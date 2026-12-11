<div align="center">

<img src="src-tauri/icons/icon.png" width="96" alt="WSLC Container Manager" />

# WSLC Container Manager

**A lightweight desktop GUI for Windows Subsystem for Linux Containers (`wslc.exe`), built with Tauri 2 (Rust + WebView2).**

**English** | [简体中文](README.zh-CN.md)

[![Release](https://img.shields.io/github/v/release/Leeyxin/wslc-gui?style=flat-square)](https://github.com/Leeyxin/wslc-gui/releases/latest)
[![Platform](https://img.shields.io/badge/platform-Windows%2011%20x64-0078D4?style=flat-square)](https://github.com/Leeyxin/wslc-gui/releases/latest)

</div>

---

## Download

Go to [Releases](https://github.com/Leeyxin/wslc-gui/releases/latest) and download the latest standalone Windows x64 executable (`wslc-gui-*-windows-x64.exe` or `.zip`). Double-click to run — no installation or runtime required.

## Screenshots

### Containers (English / 中文)
![Containers (English)](docs/screenshots/containers-en.png)
![容器列表](docs/screenshots/containers.png)

### Embedded Interactive Terminal (ConPTY + xterm.js)
![Embedded Terminal](docs/screenshots/terminal.png)

### Container Overview
![Container Overview](docs/screenshots/detail-overview.png)

### Run New Container
![Run New Container](docs/screenshots/run-modal.png)

### Images
![Images](docs/screenshots/images.png)

## Features

| Module | Capabilities |
| --- | --- |
| **Containers** | Auto-refresh list, search & filter, Start / Stop / Restart / Kill / Remove, batch actions, prune stopped containers, live CPU & memory bars, one-click open published ports in browser |
| **Run Container** | Full form for image, name, command, `-d` / `-i -t` / `--rm`, port mappings, volume/bind mounts, env vars, network, restart policy, CPU/memory limits, user, workdir, extra args, live `wslc run` command preview, streaming pull/run output |
| **Container Detail** | Overview (info, runtime config, networks, ports, mounts, env), live streaming Logs (`-f`, timestamps, tail, filter, copy), live Stats (cards + real-time charts), **embedded interactive Terminal** (ConPTY + xterm.js) + external Windows Terminal, syntax-highlighted Inspect JSON |
| **Images** | List, Pull with live progress, Build from Dockerfile, Tag, Inspect, Remove, Prune, launch container directly from an image |
| **Networks** | List, Create (driver, subnet, gateway, internal, IPv6), Inspect, Remove (built-in networks protected) |
| **Volumes** | List, Create (`guest` / `vhd` drivers, driver options), Inspect, Remove |
| **System** | Version, session list & terminate, `wslc info`, live `wslc events` monitor, open `settings.yaml` |
| **UX** | `--session` switcher, **bilingual UI (English / 简体中文)**, Dark / Light theme, F5 refresh |

## Build from Source

Prerequisites: Rust (MSVC toolchain), Visual Studio Build Tools, and WebView2 (pre-installed on Windows 11).

```powershell
cd src-tauri
cargo build --release
# Output: src-tauri\target\release\wslc-gui.exe (single self-contained executable)
```

The frontend in `ui/` is vanilla HTML/CSS/JS with zero build step (`ui/vendor/` bundles `xterm.js` 6.0).

Regenerate app icons from `src-tauri/icons/icon.svg`:

```powershell
powershell -ExecutionPolicy Bypass -File tools\make-icon.ps1
```

## Project Structure

```text
ui/                     Frontend (index.html, style.css, i18n.js, app.js, logo.svg, vendor/xterm)
src-tauri/src/main.rs   Rust backend: wslc CLI runner, streaming stdout/stderr, ConPTY terminal
src-tauri/icons/        Vector SVG source and generated PNG / multi-size ICO
.github/workflows/      Automated Windows release build & GitHub Release publishing
```
