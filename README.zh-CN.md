<div align="center">

<img src="src-tauri/icons/icon.png" width="96" alt="WSLC 容器管理器" />

# WSLC 容器管理器

**基于 Tauri 2 (Rust + WebView2) 的轻量级 Windows Subsystem for Linux 容器（`wslc.exe`）桌面图形管理工具。**

[English](README.md) | **简体中文**

[![Release](https://img.shields.io/github/v/release/Leeyxin/wslc-gui?style=flat-square)](https://github.com/Leeyxin/wslc-gui/releases/latest)
[![Platform](https://img.shields.io/badge/platform-Windows%2011%20x64-0078D4?style=flat-square)](https://github.com/Leeyxin/wslc-gui/releases/latest)

</div>

---

## 下载

前往 [Releases](https://github.com/Leeyxin/wslc-gui/releases/latest) 下载最新的 Windows x64 单文件可执行程序（`wslc-gui-*-windows-x64.exe` 或 `.zip`），双击即可运行，无需安装或额外运行环境。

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
| **容器** | 自动刷新列表、搜索与筛选、启动 / 停止 / 重启 / 强制终止 / 删除、批量操作、清理已停止容器、实时 CPU/内存条、已发布端口一键在浏览器打开 |
| **运行容器** | 表单配置镜像、名称、命令、`-d` / `-i -t` / `--rm`、端口映射、卷/目录挂载、环境变量、网络、重启策略、CPU/内存限制、用户、工作目录、额外参数；实时 `wslc run` 命令预览；自动拉取并实时显示进度 |
| **容器详情** | 概览（基本信息/配置/网络/端口/挂载/环境变量）、日志（实时跟踪 `-f`、时间戳、行数、过滤、复制）、统计（实时卡片与折线图）、**内嵌交互式终端**（ConPTY + xterm.js）与外部 Windows Terminal、高亮检查 JSON |
| **镜像** | 列表、拉取（实时进度）、从 Dockerfile 构建、打标签、检查、删除、清理、直接基于镜像运行容器 |
| **网络** | 列表、创建（驱动/子网/网关/内部/IPv6）、检查、删除（内置网络受保护） |
| **卷** | 列表、创建（`guest` / `vhd` 驱动、驱动选项）、检查、删除 |
| **系统** | 版本、会话列表与终止、`wslc info`、事件实时监视（`wslc events`）、打开 `settings.yaml` |
| **其他** | `--session` 会话切换、**中英双语切换（中文 / English）**、深色/浅色主题、F5 刷新 |

## 从源码构建

依赖：Rust（MSVC 工具链）、Visual Studio Build Tools、WebView2（Windows 11 自带）。

```powershell
cd src-tauri
cargo build --release
# 产物：src-tauri\target\release\wslc-gui.exe（单文件，前端资源已内嵌）
```

前端位于 `ui/`，为纯 HTML/CSS/JS，无需 npm 构建（`ui/vendor/` 已内置 `xterm.js` 6.0）。

从 `src-tauri/icons/icon.svg` 重新生成图标：

```powershell
powershell -ExecutionPolicy Bypass -File tools\make-icon.ps1
```

## 项目结构

```text
ui/                     前端（index.html、style.css、i18n.js、app.js、logo.svg、vendor/xterm）
src-tauri/src/main.rs   Rust 后端：wslc 命令执行、流式输出、ConPTY 交互式终端
src-tauri/icons/        矢量 SVG 源文件及生成的 PNG / 多尺寸 ICO
.github/workflows/      Windows 自动编译与 GitHub Release 发布工作流
```
