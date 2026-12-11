// WSLC 容器管理器 - Tauri 后端
// 通过调用 wslc.exe 命令行实现容器 / 镜像 / 网络 / 卷管理，并通过 ConPTY 提供交互式终端。
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::collections::HashMap;
use std::io::{Read, Write};
use std::os::windows::process::CommandExt;
use std::path::Path;
use std::process::{Child, Command, Stdio};
use std::sync::{Arc, Mutex, OnceLock};
use std::thread;

use portable_pty::{native_pty_system, ChildKiller, CommandBuilder, MasterPty, PtySize};
use serde::Serialize;
use tauri::{AppHandle, Emitter, Manager, RunEvent, State};

const CREATE_NO_WINDOW: u32 = 0x0800_0000;

/// 定位 wslc.exe：优先使用默认安装路径，否则依赖 PATH。
fn wslc_path() -> &'static str {
    static P: OnceLock<String> = OnceLock::new();
    P.get_or_init(|| {
        let default = r"C:\Program Files\WSL\wslc.exe";
        if Path::new(default).exists() {
            default.to_string()
        } else {
            "wslc.exe".to_string()
        }
    })
}

fn wslc_command(args: &[String]) -> Command {
    let mut c = Command::new(wslc_path());
    c.args(args)
        .creation_flags(CREATE_NO_WINDOW)
        .stdin(Stdio::null());
    c
}

/// 将字节流增量解码为 UTF-8，保留被截断在块末尾的多字节字符。
fn decode_chunk(pending: &mut Vec<u8>, data: &[u8]) -> String {
    pending.extend_from_slice(data);
    match std::str::from_utf8(pending) {
        Ok(s) => {
            let r = s.to_string();
            pending.clear();
            r
        }
        Err(e) if e.error_len().is_none() => {
            let valid = e.valid_up_to();
            let r = String::from_utf8_lossy(&pending[..valid]).into_owned();
            pending.drain(..valid);
            r
        }
        Err(_) => {
            let r = String::from_utf8_lossy(pending).into_owned();
            pending.clear();
            r
        }
    }
}

struct Term {
    writer: Box<dyn Write + Send>,
    master: Box<dyn MasterPty + Send>,
    killer: Box<dyn ChildKiller + Send + Sync>,
}

#[derive(Default)]
struct AppState {
    streams: Mutex<HashMap<String, Arc<Mutex<Child>>>>,
    terms: Mutex<HashMap<String, Term>>,
}

#[derive(Serialize)]
struct CmdOutput {
    code: i32,
    stdout: String,
    stderr: String,
}

#[derive(Serialize, Clone)]
struct StreamEvent {
    id: String,
    kind: String, // stdout | stderr | exit
    data: String,
    code: Option<i32>,
}

#[derive(Serialize, Clone)]
struct TermEvent {
    id: String,
    data: String,
}

/// 运行一条 wslc 命令并返回完整输出（在后台线程执行，不阻塞界面）。
#[tauri::command]
async fn wslc(args: Vec<String>) -> Result<CmdOutput, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let out = wslc_command(&args)
            .output()
            .map_err(|e| format!("无法执行 wslc：{e}"))?;
        Ok(CmdOutput {
            code: out.status.code().unwrap_or(-1),
            stdout: String::from_utf8_lossy(&out.stdout).into_owned(),
            stderr: String::from_utf8_lossy(&out.stderr).into_owned(),
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

fn kill_stream(state: &AppState, id: &str) {
    let child = state.streams.lock().unwrap().remove(id);
    if let Some(c) = child {
        let _ = c.lock().unwrap().kill();
    }
}

/// 启动一个长时间运行的 wslc 命令（如 logs -f、pull、events），输出通过 "wslc-stream" 事件推送。
#[tauri::command]
fn stream_start(
    app: AppHandle,
    state: State<'_, AppState>,
    id: String,
    args: Vec<String>,
) -> Result<(), String> {
    kill_stream(&state, &id);
    let mut child = wslc_command(&args)
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .map_err(|e| format!("无法执行 wslc：{e}"))?;
    let stdout = child.stdout.take();
    let stderr = child.stderr.take();
    let child = Arc::new(Mutex::new(child));
    state
        .streams
        .lock()
        .unwrap()
        .insert(id.clone(), child.clone());

    fn pump<R: Read + Send + 'static>(
        app: AppHandle,
        id: String,
        kind: &'static str,
        mut r: R,
    ) -> thread::JoinHandle<()> {
        thread::spawn(move || {
            let mut buf = [0u8; 8192];
            let mut pending = Vec::new();
            loop {
                match r.read(&mut buf) {
                    Ok(0) | Err(_) => break,
                    Ok(n) => {
                        let s = decode_chunk(&mut pending, &buf[..n]);
                        if !s.is_empty() {
                            let _ = app.emit(
                                "wslc-stream",
                                StreamEvent { id: id.clone(), kind: kind.into(), data: s, code: None },
                            );
                        }
                    }
                }
            }
        })
    }

    let mut handles = Vec::new();
    if let Some(o) = stdout {
        handles.push(pump(app.clone(), id.clone(), "stdout", o));
    }
    if let Some(e) = stderr {
        handles.push(pump(app.clone(), id.clone(), "stderr", e));
    }
    thread::spawn(move || {
        for h in handles {
            let _ = h.join();
        }
        let code = child.lock().unwrap().wait().ok().and_then(|s| s.code());
        let st = app.state::<AppState>();
        let mut map = st.streams.lock().unwrap();
        if map.get(&id).map(|c| Arc::ptr_eq(c, &child)).unwrap_or(false) {
            map.remove(&id);
        }
        drop(map);
        let _ = app.emit(
            "wslc-stream",
            StreamEvent { id, kind: "exit".into(), data: String::new(), code },
        );
    });
    Ok(())
}

#[tauri::command]
fn stream_stop(state: State<'_, AppState>, id: String) {
    kill_stream(&state, &id);
}

/// 打开一个嵌入式终端：在 ConPTY 中运行 `wslc exec -it <container> <shell>`。
#[tauri::command]
fn term_open(
    app: AppHandle,
    state: State<'_, AppState>,
    id: String,
    container: String,
    shell: String,
    user: Option<String>,
    cols: u16,
    rows: u16,
) -> Result<(), String> {
    term_close(state.clone(), id.clone());
    let pty = native_pty_system();
    let pair = pty
        .openpty(PtySize { rows: rows.max(5), cols: cols.max(20), pixel_width: 0, pixel_height: 0 })
        .map_err(|e| format!("创建伪终端失败：{e}"))?;
    let mut cmd = CommandBuilder::new(wslc_path());
    cmd.arg("exec");
    cmd.arg("-i");
    cmd.arg("-t");
    if let Some(u) = user.filter(|u| !u.trim().is_empty()) {
        cmd.arg("-u");
        cmd.arg(u.trim());
    }
    cmd.arg(&container);
    for part in shell.split_whitespace() {
        cmd.arg(part);
    }
    let mut child = pair
        .slave
        .spawn_command(cmd)
        .map_err(|e| format!("启动终端失败：{e}"))?;
    drop(pair.slave);
    let mut reader = pair.master.try_clone_reader().map_err(|e| e.to_string())?;
    let writer = pair.master.take_writer().map_err(|e| e.to_string())?;
    let killer = child.clone_killer();

    state.terms.lock().unwrap().insert(
        id.clone(),
        Term { writer, master: pair.master, killer },
    );

    // 输出读取线程
    {
        let app = app.clone();
        let id = id.clone();
        thread::spawn(move || {
            let mut buf = [0u8; 8192];
            let mut pending = Vec::new();
            loop {
                match reader.read(&mut buf) {
                    Ok(0) | Err(_) => break,
                    Ok(n) => {
                        let s = decode_chunk(&mut pending, &buf[..n]);
                        if !s.is_empty() {
                            let _ = app.emit("term-data", TermEvent { id: id.clone(), data: s });
                        }
                    }
                }
            }
        });
    }
    // 进程退出监视线程（ConPTY 下读端不一定会收到 EOF，需要主动清理）
    thread::spawn(move || {
        let code = child.wait().map(|s| s.exit_code()).unwrap_or(0);
        let st = app.state::<AppState>();
        st.terms.lock().unwrap().remove(&id);
        let _ = app.emit(
            "term-exit",
            TermEvent { id, data: format!("{code}") },
        );
    });
    Ok(())
}

#[tauri::command]
fn term_write(state: State<'_, AppState>, id: String, data: String) -> Result<(), String> {
    let mut terms = state.terms.lock().unwrap();
    if let Some(t) = terms.get_mut(&id) {
        t.writer.write_all(data.as_bytes()).map_err(|e| e.to_string())?;
        let _ = t.writer.flush();
    }
    Ok(())
}

#[tauri::command]
fn term_resize(state: State<'_, AppState>, id: String, cols: u16, rows: u16) -> Result<(), String> {
    let terms = state.terms.lock().unwrap();
    if let Some(t) = terms.get(&id) {
        t.master
            .resize(PtySize { rows: rows.max(5), cols: cols.max(20), pixel_width: 0, pixel_height: 0 })
            .map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
fn term_close(state: State<'_, AppState>, id: String) {
    let t = state.terms.lock().unwrap().remove(&id);
    if let Some(mut t) = t {
        let _ = t.killer.kill();
    }
}

fn is_safe_token(s: &str) -> bool {
    !s.is_empty()
        && s.chars()
            .all(|c| c.is_ascii_alphanumeric() || "-_./:@".contains(c))
}

/// 在外部 Windows Terminal（或 cmd 窗口）中打开容器 shell。
#[tauri::command]
fn open_external_terminal(container: String, shell: String) -> Result<(), String> {
    if !is_safe_token(&container) || !shell.split_whitespace().all(is_safe_token) {
        return Err("容器名称或 shell 含有非法字符".into());
    }
    let mut args: Vec<String> = vec![
        wslc_path().to_string(),
        "exec".into(),
        "-i".into(),
        "-t".into(),
        container.clone(),
    ];
    args.extend(shell.split_whitespace().map(String::from));

    let wt = Command::new("wt.exe")
        .arg("new-tab")
        .arg("--title")
        .arg(format!("wslc: {container}"))
        .args(&args)
        .spawn();
    if wt.is_ok() {
        return Ok(());
    }
    Command::new("cmd.exe")
        .arg("/c")
        .arg("start")
        .arg(format!("wslc: {container}"))
        .args(&args)
        .creation_flags(CREATE_NO_WINDOW)
        .spawn()
        .map(|_| ())
        .map_err(|e| format!("无法打开外部终端：{e}"))
}

/// 用默认浏览器打开 http(s) 链接（用于访问已发布的端口）。
#[tauri::command]
fn open_url(url: String) -> Result<(), String> {
    if !(url.starts_with("http://") || url.starts_with("https://"))
        || url.chars().any(|c| c.is_whitespace() || "\"&|^<>".contains(c))
    {
        return Err("不支持的链接".into());
    }
    Command::new("rundll32.exe")
        .arg("url.dll,FileProtocolHandler")
        .arg(&url)
        .creation_flags(CREATE_NO_WINDOW)
        .spawn()
        .map(|_| ())
        .map_err(|e| e.to_string())
}

fn main() {
    let app = tauri::Builder::default()
        .manage(AppState::default())
        .invoke_handler(tauri::generate_handler![
            wslc,
            stream_start,
            stream_stop,
            term_open,
            term_write,
            term_resize,
            term_close,
            open_external_terminal,
            open_url
        ])
        .build(tauri::generate_context!())
        .expect("启动应用失败");

    app.run(|handle, event| {
        if let RunEvent::Exit = event {
            let st = handle.state::<AppState>();
            let ids: Vec<String> = st.streams.lock().unwrap().keys().cloned().collect();
            for id in ids {
                kill_stream(&st, &id);
            }
            let mut terms = st.terms.lock().unwrap();
            for (_, t) in terms.iter_mut() {
                let _ = t.killer.kill();
            }
            terms.clear();
        }
    });
}
