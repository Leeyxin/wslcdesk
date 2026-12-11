# <img src="src-tauri/icons/icon.png" width="36" align="absmiddle" alt="WSLC" /> WSLC 容器管理器 / WSLC Container Manager

一个基于 **Tauri 2 (Rust + WebView2)** 的桌面图形界面，用于管理 Windows Subsystem for Linux 容器（`wslc.exe`），支持**中英双语切换**与深色/浅色主题。

## 下载

前往 [Releases](https://github.com/Leeyxin/wslc-gui/releases/latest) 下载最新的 Windows x64 单文件可执行程序（`wslc-gui-*-windows-x64.exe` 或 `.zip`），双击即可运行，无需安装。

## 界面预览

### 容器列表（中文 / English）
![容器列表](docs/screenshots/containers.png)
![Containers (English)](docs/screenshots/containers-en.png)

### 内嵌交互式终端（ConPTY + xterm.js）
![内嵌终端](docs/screenshots/terminal.png)

### 容器详情概览
![容器详情](docs/screenshots/detail-overview.png)

### 运行新容器
![运行新容器](docs/screenshots/run-modal.png)

### 镜像管理
![镜像管理](docs/screenshots/images.png)

## 功能

| 模块 | 功能 |
| --- | --- |
| 容器 | 列表（自动刷新、搜索、显示/隐藏已停止）、启动 / 停止 / 重启 / 强制终止 / 删除、批量操作、清理已停止容器、实时 CPU/内存、端口一键在浏览器打开 |
| 运行容器 | 表单配置镜像、名称、命令、端口映射、卷挂载、环境变量、网络、重启策略、CPU/内存限制、用户、工作目录、额外参数；实时命令预览；自动拉取并显示进度 |
| 容器详情 | 概览（基本信息/配置/网络/挂载/环境变量）、日志（实时跟踪、时间戳、行数、过滤、复制）、统计（实时图表）、**内嵌交互式终端**（ConPTY + xterm.js）、外部终端（Windows Terminal）、检查 JSON |
| 镜像 | 列表、拉取（实时进度）、从 Dockerfile 构建、打标签、检查、删除、清理、以镜像运行容器 |
| 网络 | 列表、创建（驱动/子网/网关/内部/IPv6）、检查、删除 |
| 卷 | 列表、创建（guest/vhd 驱动、选项）、检查、删除 |
| 系统 | 版本、会话列表/终止、`wslc info`、事件实时监视、打开 wslc 设置文件 |
| 其他 | `--session` 会话切换、**中英双语切换（中文 / English）**、深色/浅色主题、F5 刷新 |

## 构建

依赖：Rust (MSVC 工具链)、Visual Studio Build Tools、WebView2（Windows 11 自带）。

```powershell
cd src-tauri
cargo build --release
# 产物：src-tauri\target\release\wslc-gui.exe （单文件，前端资源已内嵌）
```

前端位于 `ui/`，为纯 HTML/CSS/JS，无需 npm 构建；`ui/vendor/` 中是 xterm.js 6.0。

重新生成图标：`powershell -File tools\make-icon.ps1`

## 结构

```
ui/                 前端（index.html / style.css / app.js / vendor/xterm）
src-tauri/src/main.rs  后端：wslc 命令执行、流式输出、ConPTY 终端
```

后端暴露的命令：`wslc`（执行并返回输出）、`stream_start/stream_stop`（流式命令，如 logs -f / pull / events）、
`term_open/term_write/term_resize/term_close`（嵌入式终端）、`open_external_terminal`、`open_url`。
