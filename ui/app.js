'use strict';
/* ============================================================
 * WSLC 容器管理器 - 前端
 * ============================================================ */
const invoke = window.__TAURI__.core.invoke;
const listen = window.__TAURI__.event.listen;

/* ---------------- 图标 ---------------- */
const ICONS = {
  box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  network: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
  restart: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
  logs: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8M16 17H8M10 9H8"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  back: '<path d="m12 19-7-7 7-7M19 12H5"/>',
  tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5"/>',
  eraser: '<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/>',
  external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  hammer: '<path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-1.13a6 6 0 0 0-2.235-.586L12 5l.5 1c.5 1 .5 2 0 3"/>',
  loader: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
};
const icon = (n, cls = '') => `<i data-icon="${n}" class="${cls}"><svg viewBox="0 0 24 24">${ICONS[n] || ''}</svg></i>`;
function hydrateIcons(root = document) {
  root.querySelectorAll('i[data-icon]').forEach((i) => {
    if (!i.firstChild) i.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[i.dataset.icon] || ''}</svg>`;
  });
}

/* ---------------- 工具函数 ---------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const stripAnsi = (s) => s.replace(/\x1b\[[0-9;?]*[ -/]*[@-~]/g, '').replace(/\x1b\][^\x07]*\x07/g, '');
const shortId = (id) => String(id || '').replace(/^sha256:/, '').slice(0, 12);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function parseJsonLines(s) {
  s = (s || '').trim();
  if (!s) return [];
  if (s.startsWith('[')) return JSON.parse(s);
  return s.split(/\r?\n/).filter((l) => l.trim()).map((l) => JSON.parse(l));
}

/** 类 shell 的参数切分，支持单双引号 */
function splitArgs(str) {
  const out = [];
  let cur = '', q = null, has = false;
  for (const ch of str || '') {
    if (q) { if (ch === q) q = null; else cur += ch; continue; }
    if (ch === '"' || ch === "'") { q = ch; has = true; continue; }
    if (/\s/.test(ch)) { if (has || cur) { out.push(cur); cur = ''; has = false; } continue; }
    cur += ch;
  }
  if (has || cur) out.push(cur);
  return out;
}
const quoteArg = (a) => (a === '' || /[\s"'&|<>^]/.test(a) ? `"${a.replace(/"/g, '\\"')}"` : a);
const cmdLine = (args) => 'wslc ' + args.map(quoteArg).join(' ');

function highlightJson(obj) {
  const json = typeof obj === 'string' ? obj : JSON.stringify(obj, null, 2);
  return esc(json).replace(/(&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;)(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g,
    (m, str, colon, bool, num) => {
      if (str) return colon ? `<span class="k">${str}</span>${colon}` : `<span class="s">${str}</span>`;
      if (bool) return `<span class="b">${bool}</span>`;
      return `<span class="n">${num}</span>`;
    });
}

function fmtDate(s) {
  if (!s) return '';
  const d = new Date(s);
  if (isNaN(d) || d.getFullYear() < 1980) return String(s).replace(/ \+\d{4} .*$/, '');
  return d.toLocaleString('zh-CN', { hour12: false });
}
function fmtBytes(n) {
  if (!n) return '0';
  const u = ['B', 'KB', 'MB', 'GB', 'TB'];
  let i = 0;
  while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
  return `${n.toFixed(n < 10 && i ? 1 : 0)} ${u[i]}`;
}

/** 解析端口字符串，如 "0.0.0.0:8080->80/tcp, :::8080->80/tcp" */
function parsePorts(str) {
  const seen = new Set();
  const out = [];
  const re = /(?:([\d.]+|\[?::\]?):)?(\d+)->(\d+)\/(\w+)/g;
  let m;
  while ((m = re.exec(str || ''))) {
    const key = `${m[2]}-${m[3]}-${m[4]}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ host: m[2], container: m[3], proto: m[4] });
  }
  return out;
}

/* ---------------- 后端调用 ---------------- */
const state = {
  page: 'containers',
  session: localStorage.getItem('wslc.session') || '',
  containers: [], stats: {}, images: [], networks: [], volumes: [],
  selected: new Set(),
  busy: new Set(),
  filter: '',
  showAll: localStorage.getItem('wslc.showAll') !== '0',
  detail: null,
  loading: {},
  error: null,
};

const sessArgs = () => (state.session ? ['--session', state.session] : []);
function cleanErr(s) {
  return String(s || '').split(/\r?\n/)
    .filter((l) => l.trim() && !/github\.com\/microsoft\/WSL\/issues/i.test(l))
    .join('\n').trim();
}
async function wslc(args) {
  const r = await invoke('wslc', { args: [...sessArgs(), ...args] });
  if (r.code !== 0) throw new Error(cleanErr(r.stderr) || cleanErr(r.stdout) || `wslc 退出码 ${r.code}`);
  return r.stdout;
}
const wslcJson = async (args) => parseJsonLines(await wslc(args));

const streamHandlers = new Map();
const termHandlers = new Map();
let seq = 0;
listen('wslc-stream', (e) => streamHandlers.get(e.payload.id)?.(e.payload));
listen('term-data', (e) => termHandlers.get(e.payload.id)?.data(e.payload.data));
listen('term-exit', (e) => termHandlers.get(e.payload.id)?.exit(e.payload.data));

function startStream(args, onEvent) {
  const id = 's' + ++seq;
  streamHandlers.set(id, (p) => { if (p.kind === 'exit') streamHandlers.delete(id); onEvent(p); });
  invoke('stream_start', { id, args: [...sessArgs(), ...args] }).catch((err) => {
    streamHandlers.delete(id);
    onEvent({ id, kind: 'stderr', data: String(err) + '\n' });
    onEvent({ id, kind: 'exit', code: -1 });
  });
  return { id, stop: () => invoke('stream_stop', { id }) };
}

/* ---------------- Toast / 弹窗 ---------------- */
function toast(msg, type = 'info', ms = 3800) {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  $('#toast-root').appendChild(t);
  setTimeout(() => { t.style.transition = 'opacity .3s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, type === 'err' ? Math.max(ms, 7000) : ms);
}

function openModal({ title, body = '', foot = '', wide = false, onClose }) {
  const bd = document.createElement('div');
  bd.className = 'modal-backdrop';
  bd.innerHTML = `<div class="modal ${wide ? 'wide' : ''}">
      <div class="modal-head"><h2>${esc(title)}</h2><button class="icon-btn" data-close>${icon('x')}</button></div>
      <div class="modal-body">${body}</div>
      ${foot ? `<div class="modal-foot">${foot}</div>` : ''}
    </div>`;
  let closed = false;
  const api = {
    el: bd,
    close(result) {
      if (closed) return;
      closed = true;
      bd.remove();
      document.removeEventListener('keydown', onKey);
      onClose?.(result);
    },
  };
  const onKey = (e) => { if (e.key === 'Escape' && bd === $('#modal-root').lastElementChild) api.close(); };
  document.addEventListener('keydown', onKey);
  bd.querySelector('[data-close]').onclick = () => api.close();
  bd.addEventListener('mousedown', (e) => { if (e.target === bd) api.close(); });
  $('#modal-root').appendChild(bd);
  return api;
}

function confirmDialog({ title = '确认', message, okText = '确定', danger = false, checkbox }) {
  return new Promise((resolve) => {
    const m = openModal({
      title,
      body: `<div style="line-height:1.6;white-space:pre-wrap">${message}</div>
        ${checkbox ? `<label class="switch-inline" style="margin-top:14px;color:var(--text)"><input type="checkbox" id="cf-check" ${checkbox.checked ? 'checked' : ''}/> ${esc(checkbox.label)}</label>` : ''}`,
      foot: `<button class="btn" data-cancel>取消</button><button class="btn ${danger ? 'danger solid' : 'primary'}" data-ok>${esc(okText)}</button>`,
      onClose: (r) => resolve(r || false),
    });
    m.el.querySelector('[data-cancel]').onclick = () => m.close(false);
    m.el.querySelector('[data-ok]').onclick = () => m.close({ ok: true, checked: !!m.el.querySelector('#cf-check')?.checked });
    m.el.querySelector('[data-ok]').focus();
  });
}

/** 通用表单弹窗 fields: [{name,label,type,placeholder,value,options,required,help}] */
function formDialog({ title, fields, okText = '确定', wide = false }) {
  return new Promise((resolve) => {
    const html = fields.map((f) => {
      const id = `f-${f.name}`;
      if (f.type === 'checkbox')
        return `<label class="switch-inline" style="color:var(--text)"><input type="checkbox" id="${id}" ${f.value ? 'checked' : ''}/> ${esc(f.label)}</label>`;
      let input;
      if (f.type === 'select')
        input = `<select id="${id}">${f.options.map((o) => { const [v, l] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}" ${v === f.value ? 'selected' : ''}>${esc(l)}</option>`; }).join('')}</select>`;
      else if (f.type === 'textarea')
        input = `<textarea id="${id}" rows="${f.rows || 4}" placeholder="${esc(f.placeholder || '')}">${esc(f.value || '')}</textarea>`;
      else
        input = `<input type="text" id="${id}" value="${esc(f.value || '')}" placeholder="${esc(f.placeholder || '')}" ${f.list ? `list="${id}-list"` : ''} spellcheck="false"/>
          ${f.list ? `<datalist id="${id}-list">${f.list.map((o) => `<option value="${esc(o)}">`).join('')}</datalist>` : ''}`;
      return `<div class="row"><label for="${id}">${esc(f.label)}${f.required ? ' *' : ''}</label>${input}${f.help ? `<div class="help">${f.help}</div>` : ''}</div>`;
    }).join('');
    const m = openModal({
      title, wide,
      body: `<form class="form" id="dlg-form" autocomplete="off">${html}<button type="submit" hidden></button></form>`,
      foot: `<button class="btn" data-cancel>取消</button><button class="btn primary" data-ok>${esc(okText)}</button>`,
      onClose: (r) => resolve(r || null),
    });
    const submit = () => {
      const vals = {};
      for (const f of fields) {
        const el = m.el.querySelector(`#f-${f.name}`);
        vals[f.name] = f.type === 'checkbox' ? el.checked : el.value.trim();
        if (f.required && !vals[f.name]) { el.focus(); el.style.borderColor = 'var(--red)'; return; }
      }
      m.close(vals);
    };
    m.el.querySelector('#dlg-form').onsubmit = (e) => { e.preventDefault(); submit(); };
    m.el.querySelector('[data-ok]').onclick = submit;
    m.el.querySelector('[data-cancel]').onclick = () => m.close(null);
    setTimeout(() => m.el.querySelector('input,select,textarea')?.focus(), 50);
  });
}

function jsonDialog(title, data) {
  const text = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
  const m = openModal({
    title, wide: true,
    body: `<pre class="code-view" style="max-height:62vh">${highlightJson(text)}</pre>`,
    foot: `<button class="btn" data-copy>${icon('copy')} 复制</button><button class="btn primary" data-ok>关闭</button>`,
  });
  m.el.querySelector('[data-ok]').onclick = () => m.close();
  m.el.querySelector('[data-copy]').onclick = () => { navigator.clipboard.writeText(text); toast('已复制到剪贴板', 'ok'); };
}

/** 运行长任务并实时显示输出（拉取、构建、运行等） */
function taskDialog({ title, args, okMsg }) {
  return new Promise((resolve) => {
    let running = true, code = null;
    const m = openModal({
      title, wide: true,
      body: `<div class="cmd-preview" style="margin-bottom:10px">${esc(cmdLine(args))}</div>
        <pre class="log-view task-output" id="task-out"></pre>`,
      foot: `<span class="muted small" id="task-status">${icon('loader', 'spin')} 正在执行…</span><span class="spacer"></span>
        <button class="btn danger" data-stop>停止</button><button class="btn primary" data-ok disabled>关闭</button>`,
      onClose: () => { if (running) s.stop(); resolve(code); },
    });
    const out = m.el.querySelector('#task-out');
    const status = m.el.querySelector('#task-status');
    let lastLineCR = false;
    const append = (text, err) => {
      text = stripAnsi(text);
      // 处理 \r 进度刷新：覆盖最后一行
      const parts = text.split(/(\r\n|\n|\r)/);
      for (const p of parts) {
        if (p === '\n' || p === '\r\n') { out.appendChild(document.createTextNode('\n')); lastLineCR = false; continue; }
        if (p === '\r') { lastLineCR = true; continue; }
        if (!p) continue;
        if (lastLineCR) {
          // 删除最后一行
          const full = out.textContent;
          const idx = full.lastIndexOf('\n');
          out.textContent = full.slice(0, idx + 1);
          lastLineCR = false;
        }
        if (err) { const sp = document.createElement('span'); sp.className = 'err'; sp.textContent = p; out.appendChild(sp); }
        else out.appendChild(document.createTextNode(p));
      }
      out.scrollTop = out.scrollHeight;
    };
    const s = startStream(args, (p) => {
      if (p.kind === 'exit') {
        running = false;
        code = p.code ?? -1;
        m.el.querySelector('[data-stop]').disabled = true;
        m.el.querySelector('[data-ok]').disabled = false;
        status.innerHTML = code === 0
          ? `<span style="color:var(--green)">✔ 已完成</span>`
          : `<span style="color:var(--red)">✖ 失败（退出码 ${code}）</span>`;
        if (code === 0 && okMsg) toast(okMsg, 'ok');
      } else append(p.data, p.kind === 'stderr' && /error|错误|失败/i.test(p.data));
    });
    m.el.querySelector('[data-stop]').onclick = () => s.stop();
    m.el.querySelector('[data-ok]').onclick = () => m.close();
  });
}

/* ---------------- 页面框架 ---------------- */
const main = $('#main');

function setCount(name, n) { const el = $(`#count-${name}`); if (el) el.textContent = n ?? ''; }

function cleanupDetail() {
  const d = state.detail;
  if (!d) return;
  d.cleanup.forEach((fn) => { try { fn(); } catch (_) { /* ignore */ } });
  state.detail = null;
}

function setPage(page) {
  state.pageCleanup?.();
  state.pageCleanup = null;
  cleanupDetail();
  state.page = page;
  $$('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.page === page));
  pages[page].render();
}

function header(title, sub, actions = '') {
  return `<div class="page-header"><h1>${title}</h1>${sub ? `<span class="sub">${sub}</span>` : ''}<span class="spacer"></span>${actions}</div>`;
}

function errorBanner(err) {
  return `<div class="banner"><b>无法执行 wslc：</b>\n${esc(err.message || err)}</div>`;
}

/* ======================= 容器页面 ======================= */
const pages = {};

pages.containers = {
  render() {
    main.innerHTML = header('容器', '', `
        <button class="btn" id="btn-prune">${icon('eraser')} 清理已停止</button>
        <button class="btn primary" id="btn-run">${icon('plus')} 运行容器</button>`) + `
      <div class="page-body">
        <div class="toolbar">
          <input type="search" class="search" id="c-filter" placeholder="搜索名称 / 镜像 / ID…" value="${esc(state.filter)}" />
          <label class="switch-inline"><input type="checkbox" id="c-all" ${state.showAll ? 'checked' : ''}/> 显示已停止容器</label>
          <span class="spacer"></span>
          <span id="c-batch" style="display:none;gap:6px;align-items:center">
            <span class="muted small" id="c-batch-n"></span>
            <button class="btn sm" data-batch="start">${icon('play')} 启动</button>
            <button class="btn sm" data-batch="stop">${icon('stop')} 停止</button>
            <button class="btn sm" data-batch="restart">${icon('restart')} 重启</button>
            <button class="btn sm danger" data-batch="remove">${icon('trash')} 删除</button>
          </span>
          <button class="icon-btn" id="c-refresh" title="刷新 (F5)">${icon('refresh')}</button>
        </div>
        <div id="c-error"></div>
        <div class="table-wrap"><table>
          <thead><tr>
            <th class="check"><input type="checkbox" id="c-check-all"/></th>
            <th>名称</th><th>镜像</th><th>状态</th><th>CPU</th><th>内存</th><th>端口</th><th>创建时间</th><th class="actions">操作</th>
          </tr></thead>
          <tbody id="c-body"><tr><td colspan="9" class="empty">${icon('loader', 'spin')} 加载中…</td></tr></tbody>
        </table></div>
      </div>`;
    $('#btn-run').onclick = () => runDialog();
    $('#btn-prune').onclick = pruneContainers;
    $('#c-refresh').onclick = () => this.refresh(true);
    $('#c-filter').oninput = (e) => { state.filter = e.target.value; this.renderRows(); };
    $('#c-all').onchange = (e) => { state.showAll = e.target.checked; localStorage.setItem('wslc.showAll', state.showAll ? '1' : '0'); this.renderRows(); };
    $('#c-check-all').onchange = (e) => {
      const rows = this.visible();
      if (e.target.checked) rows.forEach((c) => state.selected.add(c.ID)); else state.selected.clear();
      this.renderRows();
    };
    $$('[data-batch]').forEach((b) => (b.onclick = () => batchAction(b.dataset.batch)));
    $('#c-body').onclick = (e) => this.onRowClick(e);
    if (state.containers.length) this.renderRows();
    this.refresh(true);
  },

  visible() {
    const f = state.filter.toLowerCase();
    return state.containers.filter((c) =>
      (state.showAll || c.State === 'running') &&
      (!f || [c.Names, c.Image, c.ID].some((v) => String(v).toLowerCase().includes(f))));
  },

  async refresh(withStats = false) {
    if (state.loading.containers) return;
    state.loading.containers = true;
    try {
      state.containers = await wslcJson(['list', '-a', '--no-trunc', '--format', 'json']);
      state.error = null;
      const ids = new Set(state.containers.map((c) => c.ID));
      state.selected.forEach((id) => { if (!ids.has(id)) state.selected.delete(id); });
      setCount('containers', state.containers.filter((c) => c.State === 'running').length + '/' + state.containers.length);
      if (state.page === 'containers' && !state.detail) this.renderRows();
      if (withStats || state.containers.some((c) => c.State === 'running')) this.refreshStats();
    } catch (err) {
      state.error = err;
      if (state.page === 'containers' && !state.detail) {
        $('#c-error').innerHTML = errorBanner(err);
        $('#c-body').innerHTML = `<tr><td colspan="9" class="empty">无数据</td></tr>`;
      }
    } finally {
      state.loading.containers = false;
    }
  },

  async refreshStats() {
    if (state.loading.stats) return;
    if (!state.containers.some((c) => c.State === 'running')) { state.stats = {}; return; }
    state.loading.stats = true;
    try {
      const list = await wslcJson(['stats', '--no-trunc', '--format', 'json']);
      state.stats = {};
      list.forEach((s) => (state.stats[s.ID] = s));
      if (state.page === 'containers' && !state.detail) this.renderRows();
    } catch (_) { /* stats 失败不影响列表 */ } finally {
      state.loading.stats = false;
    }
  },

  renderRows() {
    const body = $('#c-body');
    if (!body) return;
    $('#c-error').innerHTML = '';
    const rows = this.visible();
    if (!rows.length) {
      body.innerHTML = `<tr><td colspan="9" class="empty">${icon('box')}<div>${state.containers.length ? '没有匹配的容器' : '还没有容器，点击右上角「运行容器」创建一个'}</div></td></tr>`;
    } else {
      body.innerHTML = rows.map((c) => {
        const running = c.State === 'running';
        const busy = state.busy.has(c.ID);
        const st = state.stats[c.ID];
        const cpu = st ? parseFloat(st.CPUPerc) || 0 : null;
        const mem = st ? parseFloat(st.MemPerc) || 0 : null;
        const ports = parsePorts(c.Ports);
        return `<tr data-id="${esc(c.ID)}" data-name="${esc(c.Names)}">
          <td class="check"><input type="checkbox" data-check ${state.selected.has(c.ID) ? 'checked' : ''}/></td>
          <td><div class="name-cell"><span class="name" data-act="open">${esc(c.Names)}</span><span class="mono muted">${shortId(c.ID)}</span></div></td>
          <td><div class="ellipsis" title="${esc(c.Image)}">${esc(c.Image)}</div><div class="mono muted small ellipsis" title="${esc(c.Command)}">${esc(String(c.Command || '').replace(/^"|"$/g, ''))}</div></td>
          <td><span class="badge ${esc(c.State)}" title="${esc(c.Status)}">${busy ? '处理中…' : esc(stateText(c.State))}</span><div class="muted small" style="margin-top:3px">${esc(c.Status)}</div></td>
          <td>${running && cpu !== null ? meter(cpu, Math.min(cpu, 100)) : '<span class="muted">—</span>'}</td>
          <td>${running && mem !== null ? `${meter(mem, mem)}<div class="muted small">${esc(st.MemUsage.split('/')[0])}</div>` : '<span class="muted">—</span>'}</td>
          <td>${ports.length ? ports.map((p) => `<a class="link mono small" data-url="http://localhost:${p.host}" title="在浏览器中打开">${p.host}→${p.container}/${p.proto}</a>`).join('<br>') : '<span class="muted">—</span>'}</td>
          <td class="small"><div>${esc(fmtDate(c.CreatedAt))}</div><div class="muted">${esc(c.RunningFor || '')}</div></td>
          <td class="actions">
            ${running
              ? `<button class="icon-btn red" data-act="stop" title="停止" ${busy ? 'disabled' : ''}>${icon('stop')}</button>`
              : `<button class="icon-btn green" data-act="start" title="启动" ${busy ? 'disabled' : ''}>${icon('play')}</button>`}
            <button class="icon-btn blue" data-act="restart" title="重启" ${busy ? 'disabled' : ''}>${icon('restart')}</button>
            <button class="icon-btn blue" data-act="terminal" title="终端" ${running ? '' : 'disabled'}>${icon('terminal')}</button>
            <button class="icon-btn blue" data-act="logs" title="日志">${icon('logs')}</button>
            <button class="icon-btn red" data-act="remove" title="删除" ${busy ? 'disabled' : ''}>${icon('trash')}</button>
          </td></tr>`;
      }).join('');
    }
    const n = state.selected.size;
    $('#c-batch').style.display = n ? 'inline-flex' : 'none';
    $('#c-batch-n').textContent = `已选 ${n} 项`;
    const all = $('#c-check-all');
    all.checked = rows.length > 0 && rows.every((c) => state.selected.has(c.ID));
  },

  onRowClick(e) {
    const tr = e.target.closest('tr[data-id]');
    if (!tr) return;
    const id = tr.dataset.id, name = tr.dataset.name;
    const link = e.target.closest('[data-url]');
    if (link) { invoke('open_url', { url: link.dataset.url }).catch((er) => toast(String(er), 'err')); return; }
    if (e.target.matches('[data-check]')) {
      e.target.checked ? state.selected.add(id) : state.selected.delete(id);
      this.renderRows();
      return;
    }
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!act) return;
    if (act === 'open') openContainer(id, 'overview');
    else if (act === 'terminal') openContainer(id, 'terminal');
    else if (act === 'logs') openContainer(id, 'logs');
    else containerAction(act, [{ id, name }]);
  },
};

const stateText = (s) => ({ running: '运行中', exited: '已停止', created: '已创建', paused: '已暂停', restarting: '重启中', dead: '已失效', removing: '删除中' }[s] || s || '未知');
const meter = (val, width) => `<div class="meter"><div class="bar"><div style="width:${Math.max(0, Math.min(100, width)).toFixed(1)}%"></div></div><span>${val.toFixed(1)}%</span></div>`;

/** 容器操作：start / stop / restart / kill / remove */
async function containerAction(act, targets, opts = {}) {
  const names = targets.map((t) => t.name || shortId(t.id));
  if (act === 'remove') {
    const anyRunning = targets.some((t) => state.containers.find((c) => c.ID === t.id)?.State === 'running');
    const r = await confirmDialog({
      title: '删除容器', danger: true, okText: '删除',
      message: `确定删除以下容器吗？此操作不可撤销。\n\n<b>${names.map(esc).join('、')}</b>`,
      checkbox: { label: '强制删除（包括正在运行的容器）', checked: anyRunning },
    });
    if (!r) return false;
    opts.force = r.checked;
  }
  if (act === 'kill') {
    const r = await confirmDialog({ title: '强制终止', danger: true, okText: '终止', message: `向 <b>${names.map(esc).join('、')}</b> 发送 SIGKILL？` });
    if (!r) return false;
  }
  const label = { start: '启动', stop: '停止', restart: '重启', kill: '终止', remove: '删除' }[act];
  targets.forEach((t) => state.busy.add(t.id));
  pages.containers.renderRows();
  let ok = 0;
  const errors = [];
  // start / restart 每次只接受一个容器，逐个执行
  for (const t of targets) {
    try {
      const args = act === 'remove' ? ['remove', ...(opts.force ? ['-f'] : []), t.id] : [act, t.id];
      await wslc(args);
      ok++;
    } catch (err) {
      errors.push(`${t.name || shortId(t.id)}：${err.message}`);
    } finally {
      state.busy.delete(t.id);
    }
  }
  if (ok) toast(`已${label} ${ok} 个容器`, 'ok');
  if (errors.length) toast(`${label}失败：\n${errors.join('\n')}`, 'err');
  if (act === 'remove') targets.forEach((t) => state.selected.delete(t.id));
  await pages.containers.refresh(true);
  return errors.length === 0;
}

function batchAction(act) {
  const targets = [...state.selected].map((id) => ({ id, name: state.containers.find((c) => c.ID === id)?.Names }));
  if (targets.length) containerAction(act, targets);
}

async function pruneContainers() {
  const r = await confirmDialog({ title: '清理已停止容器', danger: true, okText: '清理', message: '将删除所有已停止的容器，确定继续？' });
  if (!r) return;
  try {
    const out = await wslc(['container', 'prune', '-f']);
    toast(cleanErr(out) || '清理完成', 'ok');
  } catch (err) { toast(err.message, 'err'); }
  pages.containers.refresh(true);
}

/* ======================= 运行容器 ======================= */
async function runDialog(preset = {}) {
  // 预加载镜像和网络供选择
  const [imgs, nets] = await Promise.all([
    state.images.length ? state.images : wslcJson(['images', '--format', 'json']).catch(() => []),
    state.networks.length ? state.networks : wslcJson(['network', 'list', '--format', 'json']).catch(() => []),
  ]);
  const imageRefs = [...new Set(imgs.filter((i) => i.Repository !== '<none>').map((i) => `${i.Repository}:${i.Tag}`))];
  const multiRow = (kind, ph1, ph2, sep = ':') => `
    <div class="multi-row" data-kind="${kind}">
      <input type="text" placeholder="${ph1}" spellcheck="false"/><span class="sep">${sep}</span><input type="text" placeholder="${ph2}" spellcheck="false"/>
      ${kind === 'vol' ? `<label class="switch-inline" title="只读"><input type="checkbox"/>只读</label>` : ''}
      <button type="button" class="icon-btn red" data-del>${icon('x')}</button>
    </div>`;
  const m = openModal({
    title: '运行新容器', wide: true,
    body: `<form class="form" id="run-form" autocomplete="off">
      <div class="cols">
        <div class="row"><label>镜像 *</label><input type="text" id="r-image" list="r-images" placeholder="例如 nginx:latest、ubuntu" value="${esc(preset.image || '')}" spellcheck="false"/>
          <datalist id="r-images">${imageRefs.map((r) => `<option value="${esc(r)}">`).join('')}</datalist>
          <div class="help">本地不存在时会自动拉取</div></div>
        <div class="row"><label>容器名称</label><input type="text" id="r-name" placeholder="留空自动生成" spellcheck="false"/></div>
      </div>
      <div class="row"><label>启动命令（可选，覆盖镜像默认命令）</label><input type="text" id="r-cmd" placeholder="例如 sleep infinity 或 bash -c &quot;echo hi&quot;" spellcheck="false"/></div>
      <div class="check-row">
        <label><input type="checkbox" id="r-detach" checked/> 后台运行 (-d)</label>
        <label><input type="checkbox" id="r-it" checked/> 交互式 TTY (-i -t)</label>
        <label><input type="checkbox" id="r-rm"/> 停止后自动删除 (--rm)</label>
      </div>
      <div class="help" style="margin-top:-6px">勾选「交互式 TTY」可让 ubuntu / alpine 等以 shell 为默认命令的镜像保持运行。</div>

      <div class="section-title">端口映射 <button type="button" class="btn sm" data-add="port">${icon('plus')} 添加</button></div>
      <div class="multi-rows" id="rows-port"></div>
      <div class="section-title">卷 / 目录挂载 <button type="button" class="btn sm" data-add="vol">${icon('plus')} 添加</button></div>
      <div class="multi-rows" id="rows-vol"></div>
      <div class="section-title">环境变量 <button type="button" class="btn sm" data-add="env">${icon('plus')} 添加</button></div>
      <div class="multi-rows" id="rows-env"></div>

      <div class="section-title">高级</div>
      <div class="cols3">
        <div class="row"><label>网络</label><select id="r-net"><option value="">默认</option>${nets.map((n) => `<option value="${esc(n.Name)}">${esc(n.Name)} (${esc(n.Driver)})</option>`).join('')}</select></div>
        <div class="row"><label>重启策略</label><select id="r-restart"><option value="">不设置</option><option value="no">no</option><option value="always">always</option><option value="unless-stopped">unless-stopped</option><option value="on-failure">on-failure</option></select></div>
        <div class="row"><label>主机名 (-h)</label><input type="text" id="r-host" spellcheck="false"/></div>
        <div class="row"><label>CPU 数 (--cpus)</label><input type="text" id="r-cpus" placeholder="如 1.5"/></div>
        <div class="row"><label>内存限制 (-m)</label><input type="text" id="r-mem" placeholder="如 512M、2G"/></div>
        <div class="row"><label>用户 (-u)</label><input type="text" id="r-user" placeholder="name|uid[:gid]" spellcheck="false"/></div>
        <div class="row"><label>工作目录 (-w)</label><input type="text" id="r-wd" placeholder="/app" spellcheck="false"/></div>
        <div class="row" style="grid-column: span 2"><label>其他参数</label><input type="text" id="r-extra" placeholder="例如 --gpus all --shm-size 1G" spellcheck="false"/></div>
      </div>
      <div class="section-title">命令预览</div>
      <div class="cmd-preview" id="r-preview"></div>
    </form>`,
    foot: `<button class="btn" data-cancel>取消</button><button class="btn primary" data-ok>${icon('play')} 运行</button>`,
  });
  const el = m.el;
  const tpl = { port: () => multiRow('port', '主机端口 如 8080', '容器端口 如 80'), vol: () => multiRow('vol', '主机路径 或 卷名', '容器路径 如 /data'), env: () => multiRow('env', 'KEY', 'value', '=') };
  const addRow = (kind) => { $(`#rows-${kind}`, el).insertAdjacentHTML('beforeend', tpl[kind]()); update(); };
  el.querySelectorAll('[data-add]').forEach((b) => (b.onclick = () => addRow(b.dataset.add)));
  el.addEventListener('click', (e) => { const d = e.target.closest('[data-del]'); if (d) { d.parentElement.remove(); update(); } });

  const build = () => {
    const v = (id) => $(`#${id}`, el).value.trim();
    const args = ['run'];
    if ($('#r-detach', el).checked) args.push('-d');
    if ($('#r-it', el).checked) args.push('-i', '-t');
    if ($('#r-rm', el).checked) args.push('--rm');
    if (v('r-name')) args.push('--name', v('r-name'));
    $$('#rows-port .multi-row', el).forEach((r) => { const [a, b] = $$('input[type=text]', r).map((i) => i.value.trim()); if (b) args.push('-p', a ? `${a}:${b}` : b); });
    $$('#rows-vol .multi-row', el).forEach((r) => { const [a, b] = $$('input[type=text]', r).map((i) => i.value.trim()); const ro = $('input[type=checkbox]', r).checked; if (a && b) args.push('-v', `${a}:${b}${ro ? ':ro' : ''}`); });
    $$('#rows-env .multi-row', el).forEach((r) => { const [a, b] = $$('input[type=text]', r).map((i) => i.value.trim()); if (a) args.push('-e', `${a}=${b}`); });
    if (v('r-net')) args.push('--network', v('r-net'));
    if (v('r-restart')) args.push('--restart', v('r-restart'));
    if (v('r-host')) args.push('-h', v('r-host'));
    if (v('r-cpus')) args.push('--cpus', v('r-cpus'));
    if (v('r-mem')) args.push('-m', v('r-mem'));
    if (v('r-user')) args.push('-u', v('r-user'));
    if (v('r-wd')) args.push('-w', v('r-wd'));
    args.push(...splitArgs(v('r-extra')));
    args.push(v('r-image') || '<镜像>');
    args.push(...splitArgs(v('r-cmd')));
    return args;
  };
  const update = () => { $('#r-preview', el).textContent = cmdLine(build()); };
  el.addEventListener('input', update);
  el.addEventListener('change', update);
  update();
  setTimeout(() => $(preset.image ? '#r-name' : '#r-image', el).focus(), 50);

  el.querySelector('[data-cancel]').onclick = () => m.close();
  const submit = async () => {
    if (!$('#r-image', el).value.trim()) { $('#r-image', el).focus(); $('#r-image', el).style.borderColor = 'var(--red)'; return; }
    const args = build();
    m.close();
    const code = await taskDialog({ title: '运行容器', args, okMsg: '容器已启动' });
    if (state.page !== 'containers') setPage('containers'); else pages.containers.refresh(true);
    if (code === 0) state.images = [];
  };
  el.querySelector('[data-ok]').onclick = submit;
  $('#run-form', el).onsubmit = (e) => { e.preventDefault(); submit(); };
}

/* ======================= 容器详情 ======================= */
async function openContainer(id, tab = 'overview') {
  cleanupDetail();
  const c = state.containers.find((x) => x.ID === id) || { ID: id, Names: shortId(id) };
  const d = { id, name: c.Names, tab, inspect: null, cleanup: [], panes: {}, inited: {} };
  state.detail = d;
  main.innerHTML = `
    <div class="page-header">
      <button class="icon-btn" id="d-back" title="返回">${icon('back')}</button>
      <h1>${esc(c.Names)} <span class="badge" id="d-state">…</span></h1>
      <span class="sub mono">${shortId(id)}</span>
      <span class="spacer"></span>
      <span id="d-actions"></span>
    </div>
    <div class="tabs" id="d-tabs">
      <a data-tab="overview">${icon('list')} 概览</a>
      <a data-tab="logs">${icon('logs')} 日志</a>
      <a data-tab="stats">${icon('activity')} 统计</a>
      <a data-tab="terminal">${icon('terminal')} 终端</a>
      <a data-tab="inspect">${icon('code')} 检查</a>
    </div>
    <div class="detail-body" id="d-pane-overview"></div>
    <div class="detail-body fill" id="d-pane-logs"></div>
    <div class="detail-body" id="d-pane-stats"></div>
    <div class="detail-body fill" id="d-pane-terminal"></div>
    <div class="detail-body fill" id="d-pane-inspect"></div>`;
  $('#d-back').onclick = () => setPage('containers');
  $('#d-tabs').onclick = (e) => { const a = e.target.closest('[data-tab]'); if (a) showTab(a.dataset.tab); };
  $('#d-actions').onclick = async (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!act) return;
    const ok = await containerAction(act, [{ id, name: d.name }]);
    if (act === 'remove' && ok) setPage('containers');
    else refreshDetail();
  };
  await refreshDetail();
  if (state.detail !== d) return;
  showTab(tab);
  const timer = setInterval(() => { if (!document.hidden) refreshDetail(); }, 4000);
  d.cleanup.push(() => clearInterval(timer));
}

async function refreshDetail() {
  const d = state.detail;
  if (!d) return;
  try {
    const arr = parseJsonLines(await wslc(['inspect', d.id]));
    if (state.detail !== d) return;
    d.inspect = arr[0];
  } catch (err) {
    if (state.detail !== d) return;
    $('#d-state').textContent = '不存在';
    $('#d-pane-overview').innerHTML = errorBanner(err);
    return;
  }
  const s = d.inspect.State || {};
  const st = s.Status || (s.Running ? 'running' : 'exited');
  d.running = st === 'running';
  $('#d-state').className = `badge ${st}`;
  $('#d-state').textContent = stateText(st);
  $('#d-actions').innerHTML = `
    ${d.running
      ? `<button class="btn" data-act="stop">${icon('stop')} 停止</button><button class="btn" data-act="kill">${icon('zap')} 强制终止</button>`
      : `<button class="btn" data-act="start">${icon('play')} 启动</button>`}
    <button class="btn" data-act="restart">${icon('restart')} 重启</button>
    <button class="btn danger" data-act="remove">${icon('trash')} 删除</button>`;
  if (d.tab === 'overview') renderOverview();
  if (d.tab === 'inspect') renderInspect();
  if (d.tab === 'terminal') updateTermPlaceholder();
}

function showTab(tab) {
  const d = state.detail;
  if (!d) return;
  d.tab = tab;
  $$('#d-tabs a').forEach((a) => a.classList.toggle('active', a.dataset.tab === tab));
  ['overview', 'logs', 'stats', 'terminal', 'inspect'].forEach((t) => ($(`#d-pane-${t}`).style.display = t === tab ? '' : 'none'));
  if (tab === 'overview') renderOverview();
  if (tab === 'inspect') renderInspect();
  if (tab === 'logs' && !d.inited.logs) initLogs();
  if (tab === 'stats' && !d.inited.stats) initStats();
  if (tab === 'terminal') { if (!d.inited.terminal) initTerminal(); else setTimeout(() => d.term?.fitNow(), 30); }
}

function renderOverview() {
  const d = state.detail;
  const i = d?.inspect;
  if (!i) return;
  const cfg = i.Config || {}, hc = i.HostConfig || {}, s = i.State || {}, ns = i.NetworkSettings || {};
  const list = (a) => (Array.isArray(a) && a.length ? a.map((x) => `<span class="tag">${esc(x)}</span>`).join(' ') : '<span class="muted">—</span>');
  const nets = Object.entries(ns.Networks || {});
  const ports = ns.Ports || {};
  const portRows = Object.entries(ports).flatMap(([cp, binds]) => (binds || []).map((b) => ({ cp, hp: b.HostPort, hip: b.HostIp })));
  const mounts = i.Mounts || [];
  const env = cfg.Env || [];
  $('#d-pane-overview').innerHTML = `<div class="grid2">
    <div class="card"><h3>${icon('info')} 基本信息</h3><div class="kv">
      <div>名称</div><div>${esc((i.Name || '').replace(/^\//, ''))}</div>
      <div>ID</div><div class="mono">${esc(i.Id)}</div>
      <div>镜像</div><div>${esc(cfg.Image)} <span class="muted mono small">${shortId(i.Image)}</span></div>
      <div>状态</div><div>${esc(stateText(s.Status))}${s.ExitCode ? `（退出码 ${s.ExitCode}）` : ''}${s.Pid ? ` · PID ${s.Pid}` : ''}</div>
      <div>创建时间</div><div>${esc(fmtDate(i.Created))}</div>
      ${s.StartedAt ? `<div>启动时间</div><div>${esc(fmtDate(s.StartedAt))}</div>` : ''}
      ${s.FinishedAt && !d.running ? `<div>停止时间</div><div>${esc(fmtDate(s.FinishedAt))}</div>` : ''}
      ${s.Health ? `<div>健康状态</div><div>${esc(s.Health.Status)}</div>` : ''}
    </div></div>
    <div class="card"><h3>${icon('settings')} 运行配置</h3><div class="kv">
      <div>命令</div><div>${list(cfg.Cmd)}</div>
      <div>入口点</div><div>${list(cfg.Entrypoint)}</div>
      <div>工作目录</div><div class="mono">${esc(cfg.WorkingDir || '/')}</div>
      <div>用户</div><div>${esc(cfg.User || 'root (默认)')}</div>
      <div>主机名</div><div>${esc(cfg.Hostname || '—')}</div>
      <div>重启策略</div><div>${esc(hc.RestartPolicy?.Name || 'no')}</div>
      <div>资源限制</div><div>CPU：${hc.NanoCpus ? (hc.NanoCpus / 1e9).toFixed(2) : '不限'} · 内存：${hc.Memory ? fmtBytes(hc.Memory) : '不限'}</div>
    </div></div>
    <div class="card"><h3>${icon('network')} 网络与端口</h3>
      ${nets.length ? `<table><thead><tr><th>网络</th><th>IP 地址</th><th>网关</th><th>MAC</th></tr></thead><tbody>
        ${nets.map(([n, v]) => `<tr><td>${esc(n)}</td><td class="mono">${esc(v.IPAddress || '—')}</td><td class="mono">${esc(v.Gateway || '—')}</td><td class="mono small">${esc(v.MacAddress || '')}</td></tr>`).join('')}
      </tbody></table>` : '<div class="muted">无网络</div>'}
      <div style="margin-top:12px">${portRows.length ? portRows.map((p) => `<a class="link mono" data-url="http://localhost:${esc(p.hp)}">${esc(p.hip || '0.0.0.0')}:${esc(p.hp)} → ${esc(p.cp)}</a>`).join('<br>') : '<span class="muted">未发布端口</span>'}</div>
    </div>
    <div class="card"><h3>${icon('database')} 挂载</h3>
      ${mounts.length ? `<table><thead><tr><th>类型</th><th>源</th><th>目标</th><th>读写</th></tr></thead><tbody>
        ${mounts.map((mt) => `<tr><td>${esc(mt.Type)}</td><td class="mono small" style="word-break:break-all">${esc(mt.Name || mt.Source)}</td><td class="mono small">${esc(mt.Destination)}</td><td>${mt.RW === false ? '只读' : '读写'}</td></tr>`).join('')}
      </tbody></table>` : '<div class="muted">无挂载</div>'}
    </div>
    <div class="card" style="grid-column:1/-1"><h3>${icon('code')} 环境变量</h3>
      ${env.length ? `<table><tbody>${env.map((e) => { const k = e.indexOf('='); return `<tr><td class="mono small" style="width:30%;color:var(--accent)">${esc(e.slice(0, k))}</td><td class="mono small" style="word-break:break-all;user-select:text">${esc(e.slice(k + 1))}</td></tr>`; }).join('')}</tbody></table>` : '<div class="muted">无</div>'}
    </div>
  </div>`;
  $('#d-pane-overview').onclick = (e) => { const l = e.target.closest('[data-url]'); if (l) invoke('open_url', { url: l.dataset.url }); };
}

function renderInspect() {
  const d = state.detail;
  if (!d?.inspect) return;
  const pane = $('#d-pane-inspect');
  if (!pane.firstChild) {
    pane.innerHTML = `<div class="toolbar"><button class="btn sm" id="i-copy">${icon('copy')} 复制 JSON</button></div><pre class="code-view" id="i-code"></pre>`;
    $('#i-copy').onclick = () => { navigator.clipboard.writeText(JSON.stringify(state.detail.inspect, null, 2)); toast('已复制', 'ok'); };
  }
  const code = $('#i-code');
  const top = code.scrollTop;
  code.innerHTML = highlightJson(d.inspect);
  code.scrollTop = top;
}

/* ---------- 日志 ---------- */
function initLogs() {
  const d = state.detail;
  d.inited.logs = true;
  const pane = $('#d-pane-logs');
  pane.innerHTML = `
    <div class="toolbar">
      <label class="switch-inline"><input type="checkbox" id="l-follow" checked/> 实时跟踪 (-f)</label>
      <label class="switch-inline"><input type="checkbox" id="l-ts"/> 时间戳 (-t)</label>
      <label class="switch-inline">行数 <select id="l-tail"><option value="200">最后 200 行</option><option value="1000" selected>最后 1000 行</option><option value="5000">最后 5000 行</option><option value="all">全部</option></select></label>
      <input type="search" id="l-search" placeholder="过滤…" style="width:180px"/>
      <span class="spacer"></span>
      <span class="muted small" id="l-status"></span>
      <button class="btn sm" id="l-copy">${icon('copy')} 复制</button>
      <button class="btn sm" id="l-clear">${icon('eraser')} 清屏</button>
      <button class="btn sm" id="l-reload">${icon('refresh')} 重新加载</button>
    </div>
    <pre class="log-view" id="l-out"></pre>`;
  const out = $('#l-out');
  let stream = null, buf = [], pendingLine = '', flushTimer = null;
  const MAX = 20000;
  const flush = () => {
    flushTimer = null;
    const atBottom = out.scrollHeight - out.scrollTop - out.clientHeight < 40;
    const filter = $('#l-search').value.toLowerCase();
    if (buf.length > MAX) buf = buf.slice(-MAX);
    out.textContent = (filter ? buf.filter((l) => l.toLowerCase().includes(filter)) : buf).join('\n') + (pendingLine && !filter ? '\n' + pendingLine : '');
    if (atBottom) out.scrollTop = out.scrollHeight;
  };
  const schedule = () => { if (!flushTimer) flushTimer = setTimeout(flush, 80); };
  const start = () => {
    stream?.stop();
    buf = []; pendingLine = ''; out.textContent = '';
    const args = ['logs'];
    if ($('#l-follow').checked) args.push('-f');
    if ($('#l-ts').checked) args.push('-t');
    if ($('#l-tail').value !== 'all') args.push('-n', $('#l-tail').value);
    args.push(d.id);
    $('#l-status').innerHTML = $('#l-follow').checked ? `<span style="color:var(--green)">● 跟踪中</span>` : '加载中…';
    const my = startStream(args, (p) => {
      if (my !== stream) return;
      if (p.kind === 'exit') {
        if (pendingLine) { buf.push(pendingLine); pendingLine = ''; }
        $('#l-status').textContent = p.code === 0 || p.code == null ? `共 ${buf.length} 行` : `已结束（退出码 ${p.code}）`;
        schedule();
        return;
      }
      const lines = (pendingLine + stripAnsi(p.data).replace(/\r\n/g, '\n')).split('\n');
      pendingLine = lines.pop();
      buf.push(...lines);
      schedule();
    });
    stream = my;
  };
  ['l-follow', 'l-ts', 'l-tail'].forEach((id) => ($('#' + id).onchange = start));
  $('#l-search').oninput = schedule;
  $('#l-reload').onclick = start;
  $('#l-clear').onclick = () => { buf = []; pendingLine = ''; out.textContent = ''; };
  $('#l-copy').onclick = () => { navigator.clipboard.writeText(out.textContent); toast('日志已复制', 'ok'); };
  d.cleanup.push(() => stream?.stop());
  start();
}

/* ---------- 统计 ---------- */
function initStats() {
  const d = state.detail;
  d.inited.stats = true;
  const pane = $('#d-pane-stats');
  pane.innerHTML = `
    <div class="stat-cards">
      <div class="stat-card"><div class="label">CPU</div><div class="value" id="s-cpu">—</div><div class="hint">相对单核百分比</div></div>
      <div class="stat-card"><div class="label">内存</div><div class="value" id="s-mem">—</div><div class="hint" id="s-mem2"></div></div>
      <div class="stat-card"><div class="label">网络 I/O（收 / 发）</div><div class="value" id="s-net" style="font-size:17px">—</div></div>
      <div class="stat-card"><div class="label">磁盘 I/O（读 / 写）</div><div class="value" id="s-blk" style="font-size:17px">—</div></div>
      <div class="stat-card"><div class="label">进程数</div><div class="value" id="s-pids">—</div></div>
    </div>
    <div class="grid2">
      <div class="card chart-card"><h3>${icon('activity')} CPU 使用率 (%)</h3><canvas id="s-cpu-chart"></canvas></div>
      <div class="card chart-card"><h3>${icon('activity')} 内存使用率 (%)</h3><canvas id="s-mem-chart"></canvas></div>
    </div>
    <div class="muted small" id="s-note" style="margin-top:10px"></div>`;
  const cpuHist = [], memHist = [];
  let busy = false;
  const tick = async () => {
    if (busy || document.hidden || state.detail !== d || d.tab !== 'stats') return;
    if (!d.running) { $('#s-note').textContent = '容器未运行，暂无统计数据。'; return; }
    busy = true;
    try {
      const [s] = await wslcJson(['stats', '--no-trunc', '--format', 'json', d.id]);
      if (!s || state.detail !== d) return;
      const cpu = parseFloat(s.CPUPerc) || 0, mem = parseFloat(s.MemPerc) || 0;
      $('#s-cpu').textContent = cpu.toFixed(2) + '%';
      $('#s-mem').textContent = mem.toFixed(2) + '%';
      $('#s-mem2').textContent = s.MemUsage;
      $('#s-net').textContent = s.NetIO;
      $('#s-blk').textContent = s.BlockIO;
      $('#s-pids').textContent = s.PIDs;
      $('#s-note').textContent = '每 2 秒刷新，保留最近 2 分钟数据。';
      cpuHist.push(cpu); memHist.push(mem);
      if (cpuHist.length > 60) { cpuHist.shift(); memHist.shift(); }
      drawChart($('#s-cpu-chart'), cpuHist, '#3b82f6');
      drawChart($('#s-mem-chart'), memHist, '#22c55e');
    } catch (err) {
      $('#s-note').textContent = '获取统计失败：' + err.message;
    } finally { busy = false; }
  };
  tick();
  const t = setInterval(tick, 2000);
  d.cleanup.push(() => clearInterval(t));
}

function drawChart(canvas, data, color) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const css = getComputedStyle(document.documentElement);
  const grid = css.getPropertyValue('--border').trim(), muted = css.getPropertyValue('--muted').trim();
  const max = Math.max(10, Math.ceil(Math.max(...data, 0) / 10) * 10);
  const padL = 34, padB = 6, padT = 6;
  ctx.font = '11px Segoe UI'; ctx.fillStyle = muted; ctx.strokeStyle = grid; ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padT + ((h - padT - padB) * i) / 4;
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w, y); ctx.stroke();
    ctx.fillText(String(Math.round(max - (max * i) / 4)), 2, y + 4);
  }
  if (data.length < 2) return;
  const step = (w - padL) / 59;
  const pts = data.map((v, i) => [padL + (60 - data.length + i) * step, padT + (h - padT - padB) * (1 - v / max)]);
  const grad = ctx.createLinearGradient(0, padT, 0, h);
  grad.addColorStop(0, color + '55'); grad.addColorStop(1, color + '00');
  ctx.beginPath(); ctx.moveTo(pts[0][0], h - padB);
  pts.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.lineTo(pts[pts.length - 1][0], h - padB); ctx.closePath();
  ctx.fillStyle = grad; ctx.fill();
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
}

/* ---------- 终端 ---------- */
function initTerminal() {
  const d = state.detail;
  d.inited.terminal = true;
  const pane = $('#d-pane-terminal');
  pane.innerHTML = `
    <div class="toolbar">
      <label class="switch-inline">Shell
        <select id="t-shell"><option value="/bin/sh">/bin/sh</option><option value="/bin/bash">/bin/bash</option><option value="/bin/ash">/bin/ash</option><option value="/bin/zsh">/bin/zsh</option></select>
      </label>
      <input type="text" id="t-custom" placeholder="或自定义命令" style="width:180px" spellcheck="false"/>
      <input type="text" id="t-user" placeholder="用户 (可选)" style="width:120px" spellcheck="false"/>
      <button class="btn primary sm" id="t-connect">${icon('terminal')} 连接</button>
      <button class="btn sm" id="t-disconnect" disabled>${icon('x')} 断开</button>
      <span class="spacer"></span>
      <span class="muted small" id="t-status">未连接</span>
      <button class="btn sm" id="t-external" title="在 Windows Terminal 中打开">${icon('external')} 外部终端</button>
    </div>
    <div class="term-wrap" id="t-wrap"><div class="term-placeholder" id="t-ph"></div></div>`;
  const savedShell = localStorage.getItem('wslc.shell');
  if (savedShell) $('#t-shell').value = savedShell;

  const term = new Terminal({
    fontFamily: '"Cascadia Mono", "Cascadia Code", Consolas, "Microsoft YaHei UI", monospace',
    fontSize: 13.5, cursorBlink: true, allowProposedApi: true, scrollback: 5000,
    theme: { background: '#0b0d12', foreground: '#d6dbe6', cursor: '#3b82f6', selectionBackground: '#3b82f655' },
  });
  const fit = new FitAddon.FitAddon();
  term.loadAddon(fit);
  let opened = false;
  const termId = 't' + ++seq;
  let connected = false;
  const t = {
    fitNow() {
      if ($('#d-pane-terminal').style.display === 'none') return;
      if (!opened) { term.open($('#t-wrap')); opened = true; }
      try { fit.fit(); } catch (_) { /* ignore */ }
      if (connected) invoke('term_resize', { id: termId, cols: term.cols, rows: term.rows }).catch(() => {});
    },
  };
  d.term = t;
  const ro = new ResizeObserver(() => t.fitNow());
  ro.observe($('#t-wrap'));

  const setConnected = (v, msg) => {
    connected = v;
    $('#t-connect').disabled = v;
    $('#t-disconnect').disabled = !v;
    $('#t-status').innerHTML = v ? `<span style="color:var(--green)">● 已连接</span>` : esc(msg || '未连接');
    updateTermPlaceholder();
  };
  termHandlers.set(termId, {
    data: (s) => term.write(s),
    exit: (code) => { term.write(`\r\n\x1b[90m[会话已结束，退出码 ${code}]\x1b[0m\r\n`); setConnected(false, '已断开'); },
  });
  term.onData((data) => { if (connected) invoke('term_write', { id: termId, data }).catch(() => {}); });

  const shellCmd = () => $('#t-custom').value.trim() || $('#t-shell').value;
  const connect = async () => {
    if (!d.running) { toast('容器未运行，请先启动容器', 'err'); return; }
    localStorage.setItem('wslc.shell', $('#t-shell').value);
    t.fitNow();
    term.reset();
    try {
      await invoke('term_open', { id: termId, container: d.id, shell: shellCmd(), user: $('#t-user').value.trim() || null, cols: term.cols, rows: term.rows });
      setConnected(true);
      term.focus();
    } catch (err) { toast(String(err), 'err'); setConnected(false, '连接失败'); }
  };
  $('#t-connect').onclick = connect;
  $('#t-disconnect').onclick = () => { invoke('term_close', { id: termId }); setConnected(false, '已断开'); };
  $('#t-external').onclick = () => invoke('open_external_terminal', { container: d.name || d.id, shell: shellCmd() }).catch((e) => toast(String(e), 'err'));
  d.cleanup.push(() => { ro.disconnect(); invoke('term_close', { id: termId }); termHandlers.delete(termId); term.dispose(); });
  d.termConnected = () => connected;
  setTimeout(() => { t.fitNow(); if (d.running) connect(); else updateTermPlaceholder(); }, 50);
}

function updateTermPlaceholder() {
  const d = state.detail;
  const ph = $('#t-ph');
  if (!d || !ph) return;
  const connected = d.termConnected?.();
  ph.style.display = connected ? 'none' : (d.running ? 'none' : 'grid');
  ph.innerHTML = d.running ? '' : `<div>${icon('terminal')}<div style="margin-top:8px">容器未运行，启动容器后即可连接终端</div></div>`;
}

/* ======================= 镜像页面 ======================= */
const imageRef = (i) => (i.Repository && i.Repository !== '<none>' ? `${i.Repository}:${i.Tag}` : i.ID);

pages.images = {
  render() {
    main.innerHTML = header('镜像', '', `
        <button class="btn" id="i-prune">${icon('eraser')} 清理</button>
        <button class="btn" id="i-build">${icon('hammer')} 构建</button>
        <button class="btn primary" id="i-pull">${icon('download')} 拉取镜像</button>`) + `
      <div class="page-body">
        <div class="toolbar">
          <input type="search" class="search" id="i-filter" placeholder="搜索仓库 / 标签 / ID…"/>
          <span class="spacer"></span>
          <button class="icon-btn" id="i-refresh" title="刷新">${icon('refresh')}</button>
        </div>
        <div id="i-error"></div>
        <div class="table-wrap"><table>
          <thead><tr><th>仓库</th><th>标签</th><th>镜像 ID</th><th>大小</th><th>创建时间</th><th>容器</th><th class="actions">操作</th></tr></thead>
          <tbody id="i-body"><tr><td colspan="7" class="empty">${icon('loader', 'spin')} 加载中…</td></tr></tbody>
        </table></div>
      </div>`;
    $('#i-pull').onclick = pullDialog;
    $('#i-build').onclick = buildDialog;
    $('#i-prune').onclick = pruneImages;
    $('#i-refresh').onclick = () => this.refresh();
    $('#i-filter').oninput = () => this.renderRows();
    $('#i-body').onclick = (e) => this.onClick(e);
    if (state.images.length) this.renderRows();
    this.refresh();
  },
  async refresh() {
    if (state.loading.images) return;
    state.loading.images = true;
    try {
      state.images = await wslcJson(['images', '--format', 'json']);
      setCount('images', state.images.length);
      if (state.page === 'images') this.renderRows();
    } catch (err) {
      if (state.page === 'images') { $('#i-error').innerHTML = errorBanner(err); $('#i-body').innerHTML = ''; }
    } finally { state.loading.images = false; }
  },
  renderRows() {
    const body = $('#i-body');
    if (!body) return;
    $('#i-error').innerHTML = '';
    const f = $('#i-filter').value.toLowerCase();
    const rows = state.images.filter((i) => !f || [i.Repository, i.Tag, i.ID].some((v) => String(v).toLowerCase().includes(f)));
    body.innerHTML = rows.length ? rows.map((i) => `<tr data-ref="${esc(imageRef(i))}">
        <td><b>${esc(i.Repository)}</b></td>
        <td><span class="tag">${esc(i.Tag)}</span></td>
        <td class="mono muted">${esc(shortId(i.ID))}</td>
        <td>${esc(i.Size)}</td>
        <td class="small">${esc(i.CreatedSince || fmtDate(i.CreatedAt))}</td>
        <td>${i.Containers && i.Containers !== '0' && i.Containers !== 'N/A' ? `<span class="badge running plain">${esc(i.Containers)}</span>` : '<span class="muted">0</span>'}</td>
        <td class="actions">
          <button class="icon-btn green" data-act="run" title="用此镜像运行容器">${icon('play')}</button>
          <button class="icon-btn blue" data-act="tag" title="添加标签">${icon('tag')}</button>
          <button class="icon-btn blue" data-act="inspect" title="检查">${icon('code')}</button>
          <button class="icon-btn red" data-act="remove" title="删除">${icon('trash')}</button>
        </td></tr>`).join('')
      : `<tr><td colspan="7" class="empty">${icon('layers')}<div>${state.images.length ? '没有匹配的镜像' : '暂无镜像，点击「拉取镜像」开始'}</div></td></tr>`;
  },
  async onClick(e) {
    const tr = e.target.closest('tr[data-ref]');
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!tr || !act) return;
    const ref = tr.dataset.ref;
    if (act === 'run') runDialog({ image: ref });
    else if (act === 'inspect') {
      try { jsonDialog(`镜像：${ref}`, parseJsonLines(await wslc(['image', 'inspect', ref]))); } catch (err) { toast(err.message, 'err'); }
    } else if (act === 'tag') {
      const v = await formDialog({ title: `为 ${ref} 添加标签`, okText: '添加', fields: [{ name: 'target', label: '新的镜像引用', placeholder: 'myrepo/myimage:v1', required: true }] });
      if (!v) return;
      try { await wslc(['tag', ref, v.target]); toast('标签已添加', 'ok'); this.refresh(); } catch (err) { toast(err.message, 'err'); }
    } else if (act === 'remove') {
      const r = await confirmDialog({ title: '删除镜像', danger: true, okText: '删除', message: `确定删除镜像 <b>${esc(ref)}</b> 吗？`, checkbox: { label: '强制删除 (-f)', checked: false } });
      if (!r) return;
      try { await wslc(['rmi', ...(r.checked ? ['-f'] : []), ref]); toast('镜像已删除', 'ok'); } catch (err) { toast(err.message, 'err'); }
      this.refresh();
    }
  },
};

async function pullDialog() {
  const v = await formDialog({
    title: '拉取镜像', okText: '拉取',
    fields: [
      { name: 'image', label: '镜像名称', placeholder: '例如 nginx:latest 或 docker.m.daocloud.io/library/redis', required: true, help: '可使用镜像加速地址作为前缀' },
      { name: 'all', label: '下载所有标签 (-a)', type: 'checkbox' },
    ],
  });
  if (!v) return;
  const code = await taskDialog({ title: `拉取 ${v.image}`, args: ['pull', ...(v.all ? ['-a'] : []), v.image], okMsg: '镜像拉取完成' });
  if (code === 0 && state.page === 'images') pages.images.refresh();
}

async function buildDialog() {
  const v = await formDialog({
    title: '从 Dockerfile 构建镜像', okText: '构建', wide: true,
    fields: [
      { name: 'path', label: '构建上下文目录（Windows 路径）', placeholder: 'C:\\projects\\myapp', required: true },
      { name: 'file', label: 'Dockerfile 路径（可选，默认为上下文中的 Dockerfile）', placeholder: 'C:\\projects\\myapp\\Dockerfile' },
      { name: 'tag', label: '镜像标签 (-t)', placeholder: 'myapp:latest' },
      { name: 'args', label: '构建参数（每行一个 KEY=VALUE）', type: 'textarea', rows: 3 },
      { name: 'nocache', label: '不使用缓存 (--no-cache)', type: 'checkbox' },
      { name: 'pull', label: '始终拉取基础镜像 (--pull)', type: 'checkbox' },
    ],
  });
  if (!v) return;
  const args = ['build', '--progress', 'plain'];
  if (v.tag) args.push('-t', v.tag);
  if (v.file) args.push('-f', v.file);
  v.args.split(/\r?\n/).map((s) => s.trim()).filter(Boolean).forEach((a) => args.push('--build-arg', a));
  if (v.nocache) args.push('--no-cache');
  if (v.pull) args.push('--pull');
  args.push(v.path);
  const code = await taskDialog({ title: '构建镜像', args, okMsg: '镜像构建完成' });
  if (code === 0 && state.page === 'images') pages.images.refresh();
}

async function pruneImages() {
  const r = await confirmDialog({ title: '清理镜像', danger: true, okText: '清理', message: '删除悬空（未标记）镜像。', checkbox: { label: '删除所有未被容器使用的镜像 (-a)', checked: false } });
  if (!r) return;
  try { const out = await wslc(['image', 'prune', '-f', ...(r.checked ? ['-a'] : [])]); toast(cleanErr(out) || '清理完成', 'ok'); } catch (err) { toast(err.message, 'err'); }
  pages.images.refresh();
}

/* ======================= 网络页面 ======================= */
const BUILTIN_NETS = ['bridge', 'host', 'none'];
pages.networks = {
  render() {
    main.innerHTML = header('网络', '', `<button class="btn primary" id="n-create">${icon('plus')} 创建网络</button>`) + `
      <div class="page-body">
        <div class="toolbar"><span class="spacer"></span><button class="icon-btn" id="n-refresh" title="刷新">${icon('refresh')}</button></div>
        <div id="n-error"></div>
        <div class="table-wrap"><table>
          <thead><tr><th>名称</th><th>网络 ID</th><th>驱动</th><th>范围</th><th>IPv4 / IPv6</th><th>内部</th><th>创建时间</th><th class="actions">操作</th></tr></thead>
          <tbody id="n-body"><tr><td colspan="8" class="empty">${icon('loader', 'spin')} 加载中…</td></tr></tbody>
        </table></div>
      </div>`;
    $('#n-create').onclick = () => this.create();
    $('#n-refresh').onclick = () => this.refresh();
    $('#n-body').onclick = (e) => this.onClick(e);
    this.refresh();
  },
  async refresh() {
    try {
      state.networks = await wslcJson(['network', 'list', '--format', 'json']);
      setCount('networks', state.networks.length);
      if (state.page !== 'networks') return;
      $('#n-error').innerHTML = '';
      $('#n-body').innerHTML = state.networks.map((n) => `<tr data-name="${esc(n.Name)}">
        <td><b>${esc(n.Name)}</b>${BUILTIN_NETS.includes(n.Name) ? ' <span class="tag">内置</span>' : ''}</td>
        <td class="mono muted">${esc(shortId(n.ID))}</td>
        <td>${esc(n.Driver)}</td><td>${esc(n.Scope)}</td>
        <td>${n.IPv4 === 'true' ? '✔' : '✖'} / ${n.IPv6 === 'true' ? '✔' : '✖'}</td>
        <td>${n.Internal === 'true' ? '是' : '否'}</td>
        <td class="small">${esc(fmtDate(n.CreatedAt))}</td>
        <td class="actions">
          <button class="icon-btn blue" data-act="inspect" title="检查">${icon('code')}</button>
          <button class="icon-btn red" data-act="remove" title="删除" ${BUILTIN_NETS.includes(n.Name) ? 'disabled' : ''}>${icon('trash')}</button>
        </td></tr>`).join('') || `<tr><td colspan="8" class="empty">暂无网络</td></tr>`;
    } catch (err) {
      if (state.page === 'networks') { $('#n-error').innerHTML = errorBanner(err); $('#n-body').innerHTML = ''; }
    }
  },
  async onClick(e) {
    const tr = e.target.closest('tr[data-name]');
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!tr || !act) return;
    const name = tr.dataset.name;
    if (act === 'inspect') {
      try { jsonDialog(`网络：${name}`, parseJsonLines(await wslc(['network', 'inspect', name]))); } catch (err) { toast(err.message, 'err'); }
    } else if (act === 'remove') {
      if (!(await confirmDialog({ title: '删除网络', danger: true, okText: '删除', message: `确定删除网络 <b>${esc(name)}</b>？` }))) return;
      try { await wslc(['network', 'remove', name]); toast('网络已删除', 'ok'); } catch (err) { toast(err.message, 'err'); }
      this.refresh();
    }
  },
  async create() {
    const v = await formDialog({
      title: '创建网络', okText: '创建',
      fields: [
        { name: 'name', label: '网络名称', required: true, placeholder: 'my-net' },
        { name: 'driver', label: '驱动', type: 'select', options: ['bridge', 'host', 'null'], value: 'bridge' },
        { name: 'subnet', label: '子网 (CIDR，可选)', placeholder: '172.30.0.0/16' },
        { name: 'gateway', label: '网关（可选）', placeholder: '172.30.0.1' },
        { name: 'internal', label: '内部网络（禁止外部访问）', type: 'checkbox' },
        { name: 'ipv6', label: '启用 IPv6', type: 'checkbox' },
      ],
    });
    if (!v) return;
    const args = ['network', 'create', '-d', v.driver];
    if (v.subnet) args.push('--subnet', v.subnet);
    if (v.gateway) args.push('--gateway', v.gateway);
    if (v.internal) args.push('--internal');
    if (v.ipv6) args.push('--ipv6');
    args.push(v.name);
    try { await wslc(args); toast('网络已创建', 'ok'); } catch (err) { toast(err.message, 'err'); }
    this.refresh();
  },
};

/* ======================= 卷页面 ======================= */
pages.volumes = {
  render() {
    main.innerHTML = header('卷', '', `<button class="btn primary" id="v-create">${icon('plus')} 创建卷</button>`) + `
      <div class="page-body">
        <div class="toolbar"><span class="spacer"></span><button class="icon-btn" id="v-refresh" title="刷新">${icon('refresh')}</button></div>
        <div id="v-error"></div>
        <div class="table-wrap"><table>
          <thead><tr><th>名称</th><th>驱动</th><th>挂载点</th><th>标签</th><th class="actions">操作</th></tr></thead>
          <tbody id="v-body"><tr><td colspan="5" class="empty">${icon('loader', 'spin')} 加载中…</td></tr></tbody>
        </table></div>
      </div>`;
    $('#v-create').onclick = () => this.create();
    $('#v-refresh').onclick = () => this.refresh();
    $('#v-body').onclick = (e) => this.onClick(e);
    this.refresh();
  },
  async refresh() {
    try {
      state.volumes = await wslcJson(['volume', 'list', '--format', 'json']);
      setCount('volumes', state.volumes.length);
      if (state.page !== 'volumes') return;
      $('#v-error').innerHTML = '';
      $('#v-body').innerHTML = state.volumes.map((v) => `<tr data-name="${esc(v.Name)}">
        <td><b>${esc(v.Name)}</b></td><td>${esc(v.Driver || '')}</td>
        <td class="mono small muted ellipsis" title="${esc(v.Mountpoint || '')}">${esc(v.Mountpoint || '—')}</td>
        <td class="small">${v.Labels ? (typeof v.Labels === 'string' ? v.Labels : Object.entries(v.Labels).map(([k, x]) => `${k}=${x}`).join(', ')).split(',').filter(Boolean).map((l) => `<span class="tag">${esc(l)}</span>`).join('') : '<span class="muted">—</span>'}</td>
        <td class="actions">
          <button class="icon-btn blue" data-act="inspect" title="检查">${icon('code')}</button>
          <button class="icon-btn red" data-act="remove" title="删除">${icon('trash')}</button>
        </td></tr>`).join('') || `<tr><td colspan="5" class="empty">${icon('database')}<div>暂无卷</div></td></tr>`;
    } catch (err) {
      if (state.page === 'volumes') { $('#v-error').innerHTML = errorBanner(err); $('#v-body').innerHTML = ''; }
    }
  },
  async onClick(e) {
    const tr = e.target.closest('tr[data-name]');
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!tr || !act) return;
    const name = tr.dataset.name;
    if (act === 'inspect') {
      try { jsonDialog(`卷：${name}`, parseJsonLines(await wslc(['volume', 'inspect', name]))); } catch (err) { toast(err.message, 'err'); }
    } else if (act === 'remove') {
      if (!(await confirmDialog({ title: '删除卷', danger: true, okText: '删除', message: `确定删除卷 <b>${esc(name)}</b>？卷中的数据将永久丢失。` }))) return;
      try { await wslc(['volume', 'remove', name]); toast('卷已删除', 'ok'); } catch (err) { toast(err.message, 'err'); }
      this.refresh();
    }
  },
  async create() {
    const v = await formDialog({
      title: '创建卷', okText: '创建',
      fields: [
        { name: 'name', label: '卷名称（留空自动生成）', placeholder: 'my-data' },
        { name: 'driver', label: '驱动', type: 'select', options: [['guest', 'guest（默认）'], ['vhd', 'vhd']], value: 'guest' },
        { name: 'opts', label: '驱动选项（每行一个 key=value，可选）', type: 'textarea', rows: 3 },
      ],
    });
    if (!v) return;
    const args = ['volume', 'create', '-d', v.driver];
    v.opts.split(/\r?\n/).map((s) => s.trim()).filter(Boolean).forEach((o) => args.push('-o', o));
    if (v.name) args.push(v.name);
    try { await wslc(args); toast('卷已创建', 'ok'); } catch (err) { toast(err.message, 'err'); }
    this.refresh();
  },
};

/* ======================= 系统页面 ======================= */
pages.system = {
  render() {
    main.innerHTML = header('系统', '', `<button class="btn" id="y-settings">${icon('settings')} 打开 wslc 设置文件</button>`) + `
      <div class="page-body">
        <div class="grid2">
          <div class="card"><h3>${icon('info')} 版本</h3><pre class="mono" id="y-version" style="margin:0;white-space:pre-wrap;user-select:text">加载中…</pre></div>
          <div class="card"><h3>${icon('cpu')} 会话</h3><pre class="mono" id="y-sessions" style="margin:0;white-space:pre-wrap;user-select:text">加载中…</pre>
            <div style="margin-top:10px"><button class="btn sm danger" id="y-terminate">${icon('x')} 终止会话…</button></div></div>
        </div>
        <div class="card" style="margin-top:14px"><h3>${icon('code')} 系统信息 (wslc info)</h3><pre class="code-view" id="y-info" style="max-height:340px">加载中…</pre></div>
        <div class="card" style="margin-top:14px">
          <h3>${icon('activity')} 事件监视 (wslc events) <span class="spacer" style="flex:1"></span>
            <button class="btn sm" id="y-events">${icon('play')} 开始监视</button></h3>
          <pre class="log-view" id="y-events-out" style="height:220px"></pre>
        </div>
      </div>`;
    $('#y-settings').onclick = () => { startStream(['settings'], () => {}); toast('已在默认编辑器中打开设置文件'); };
    $('#y-terminate').onclick = async () => {
      const v = await formDialog({ title: '终止会话', okText: '终止', fields: [{ name: 'id', label: '会话 ID 或名称', required: true }] });
      if (!v) return;
      try { await wslc(['system', 'session', 'terminate', v.id]); toast('会话已终止', 'ok'); } catch (err) { toast(err.message, 'err'); }
      this.render();
    };
    let ev = null;
    const btn = $('#y-events');
    btn.onclick = () => {
      if (ev) { ev.stop(); return; }
      const out = $('#y-events-out');
      btn.innerHTML = `${icon('stop')} 停止监视`;
      out.textContent = '';
      ev = startStream(['events'], (p) => {
        if (p.kind === 'exit') { ev = null; if ($('#y-events')) btn.innerHTML = `${icon('play')} 开始监视`; return; }
        out.textContent += stripAnsi(p.data);
        out.scrollTop = out.scrollHeight;
      });
    };
    state.pageCleanup = () => ev?.stop();
    wslc(['version']).then((s) => ($('#y-version').textContent = s.trim())).catch((e) => ($('#y-version').textContent = e.message));
    wslc(['system', 'session', 'list', '--verbose']).catch(() => wslc(['system', 'session', 'list']))
      .then((s) => ($('#y-sessions').textContent = s.trim() || '无')).catch((e) => ($('#y-sessions').textContent = e.message));
    wslc(['info', '--format', 'json']).then((s) => {
      try { $('#y-info').innerHTML = highlightJson(JSON.parse(s)); } catch (_) { $('#y-info').textContent = s; }
    }).catch((e) => ($('#y-info').textContent = e.message));
  },
};

/* ======================= 初始化 ======================= */
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  localStorage.setItem('wslc.theme', t);
  const b = $('#theme-toggle');
  b.innerHTML = icon(t === 'dark' ? 'sun' : 'moon');
}

async function loadSessions() {
  const sel = $('#session-select');
  try {
    const r = await invoke('wslc', { args: ['info', '--format', 'json'] });
    const info = JSON.parse(r.stdout);
    const names = (info.Server?.Sessions || []).map((s) => s.Name).filter(Boolean);
    if (state.session && !names.includes(state.session)) names.push(state.session);
    sel.innerHTML = `<option value="">默认会话</option>` + names.map((n) => `<option value="${esc(n)}" ${n === state.session ? 'selected' : ''}>${esc(n)}</option>`).join('');
  } catch (_) { /* ignore */ }
}

function startAutoRefresh() {
  setInterval(() => {
    if (!$('#auto-refresh').checked || document.hidden || state.detail) return;
    if (state.page === 'containers') pages.containers.refresh();
  }, 3000);
}

function init() {
  hydrateIcons();
  applyTheme(localStorage.getItem('wslc.theme') || 'dark');
  $('#theme-toggle').onclick = () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  $('#nav').onclick = (e) => {
    const a = e.target.closest('a[data-page]');
    if (!a) return;
    setPage(a.dataset.page);
  };
  $('#session-select').onchange = (e) => {
    state.session = e.target.value;
    localStorage.setItem('wslc.session', state.session);
    state.containers = []; state.images = []; state.networks = []; state.volumes = []; state.stats = {};
    setPage(state.page);
    preloadCounts();
  };
  document.addEventListener('keydown', (e) => {
    if (e.key === 'F5' || (e.ctrlKey && e.key === 'r')) {
      e.preventDefault();
      if (state.detail) refreshDetail(); else pages[state.page].refresh?.(true);
    }
  });
  document.addEventListener('contextmenu', (e) => { if (!e.target.closest('input,textarea,.log-view,.code-view,pre')) e.preventDefault(); });

  wslc(['version']).then((s) => ($('#wslc-version').textContent = s.trim())).catch(() => ($('#wslc-version').textContent = '未检测到 wslc'));
  loadSessions();
  setPage('containers');
  preloadCounts();
  startAutoRefresh();
}

function preloadCounts() {
  wslcJson(['images', '--format', 'json']).then((l) => { state.images = l; setCount('images', l.length); }).catch(() => {});
  wslcJson(['network', 'list', '--format', 'json']).then((l) => { state.networks = l; setCount('networks', l.length); }).catch(() => {});
  wslcJson(['volume', 'list', '--format', 'json']).then((l) => { state.volumes = l; setCount('volumes', l.length); }).catch(() => {});
}

init();
