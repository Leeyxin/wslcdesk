# Renders src-tauri/icons/icon.svg via Edge headless into icon.png (256x256) and multi-size icon.ico
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$out = Join-Path $root 'src-tauri\icons'
$svgPath = Join-Path $out 'icon.svg'
$rawPng = Join-Path $env:TEMP 'wslc-icon-512.png'
$htmlPath = Join-Path $env:TEMP 'wslc-icon-render.html'

$edge = @(
    "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
    "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw "Microsoft Edge not found" }

$svg = Get-Content -Raw -Encoding UTF8 $svgPath
@"
<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;padding:0;width:512px;height:512px;background:transparent;overflow:hidden}
svg{display:block;width:512px;height:512px}
</style></head><body>$svg</body></html>
"@ | Set-Content -Encoding UTF8 $htmlPath

$url = 'file:///' + ($htmlPath -replace '\\', '/')
$profileDir = Join-Path $env:TEMP ('edge-icon-' + [guid]::NewGuid().ToString('N'))
$proc = Start-Process -FilePath $edge -ArgumentList @(
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    "--user-data-dir=$profileDir",
    '--force-device-scale-factor=1',
    '--default-background-color=00000000',
    '--window-size=512,512',
    "--screenshot=$rawPng",
    $url
) -Wait -PassThru -WindowStyle Hidden
Remove-Item -Recurse -Force $profileDir -ErrorAction SilentlyContinue
if (-not (Test-Path $rawPng)) { throw "Failed to render icon PNG (exit=$($proc.ExitCode))" }

$src = [System.Drawing.Image]::FromFile($rawPng)
function Resize-Bitmap([System.Drawing.Image]$img, [int]$s) {
    $bmp = New-Object System.Drawing.Bitmap $s, $s
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.CompositingQuality = 'HighQuality'
    $g.InterpolationMode = 'HighQualityBicubic'
    $g.SmoothingMode = 'HighQuality'
    $g.PixelOffsetMode = 'HighQuality'
    $g.Clear([System.Drawing.Color]::Transparent)
    $g.DrawImage($img, 0, 0, $s, $s)
    $g.Dispose()
    return $bmp
}

$sizes = 16, 24, 32, 48, 64, 128, 256
$pngs = @()
foreach ($s in $sizes) {
    $b = Resize-Bitmap $src $s
    $ms = New-Object System.IO.MemoryStream
    $b.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
    $pngs += , $ms.ToArray()
    if ($s -eq 256) { $b.Save((Join-Path $out 'icon.png'), [System.Drawing.Imaging.ImageFormat]::Png) }
    $b.Dispose()
}
$src.Dispose()

$fs = [System.IO.File]::Create((Join-Path $out 'icon.ico'))
$bw = New-Object System.IO.BinaryWriter $fs
$bw.Write([UInt16]0); $bw.Write([UInt16]1); $bw.Write([UInt16]$sizes.Count)
$offset = 6 + 16 * $sizes.Count
for ($i = 0; $i -lt $sizes.Count; $i++) {
    $s = $sizes[$i]; $d = $pngs[$i]
    $dim = if ($s -ge 256) { 0 } else { $s }
    $bw.Write([byte]$dim); $bw.Write([byte]$dim); $bw.Write([byte]0); $bw.Write([byte]0)
    $bw.Write([UInt16]1); $bw.Write([UInt16]32); $bw.Write([UInt32]$d.Length); $bw.Write([UInt32]$offset)
    $offset += $d.Length
}
foreach ($d in $pngs) { $bw.Write($d) }
$bw.Close()

Remove-Item $rawPng, $htmlPath -ErrorAction SilentlyContinue
Write-Output "Rendered crisp icons to $out"
