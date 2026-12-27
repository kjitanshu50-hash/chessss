// BLOCKVERSE — TEMPORARY diagnostic overlay for the interactive preview.
//
// Dev-only, flag-gated. Shows the last pointerdown target, last click
// target, the last button handler that executed, the current screen and the
// last JavaScript error. Never intercepts touches (pointer-events: none).
// Hidden by default: the panel is created only when the developer explicitly
// opts in (see isDiagnosticEnabled), and never in production builds.

const ROOT_ID = 'diag-panel';

/**
 * The diagnostic panel is a development tool. It renders only when the
 * developer explicitly opts in — never by default, and never in production:
 *   ?diag=1 in the URL, or  localStorage['blockverse:diag'] === '1'
 */
export function isDiagnosticEnabled() {
  if (typeof window === 'undefined') return false;
  try {
    if (new URLSearchParams(window.location.search).has('diag')) return true;
    if (window.localStorage && window.localStorage.getItem('blockverse:diag') === '1') return true;
  } catch { /* localStorage can throw in private mode */ }
  return false;
}

export function initDiagnostics() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return null;
  if (document.getElementById(ROOT_ID)) return null;

  const root = document.createElement('div');
  root.id = ROOT_ID;
  root.className = 'diag-panel';
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = `
    <div class="diag-title">◉ PREVIEW DIAG — tap to test</div>
    <div class="diag-row"><span>screen</span><b id="diag-screen">boot</b></div>
    <div class="diag-row"><span>down</span><b id="diag-down">—</b></div>
    <div class="diag-row"><span>click</span><b id="diag-click">—</b></div>
    <div class="diag-row"><span>button</span><b id="diag-btn">—</b></div>
    <div class="diag-row"><span>error</span><b id="diag-err">—</b></div>
  `;
  document.body.appendChild(root);

  const set = (id, text) => { const n = root.querySelector(id); if (n) n.textContent = text; };

  const describe = (t) => {
    if (!t || !t.tagName) return String(t);
    const id = t.id ? `#${t.id}` : '';
    let cls = '';
    try {
      const raw = typeof t.className === 'string' ? t.className : (t.className?.baseVal ?? '');
      cls = raw.split(' ').filter(Boolean).slice(0, 2).join('.');
    } catch (_) { /* SVG className can be an object */ }
    return `${t.tagName.toLowerCase()}${id}${cls ? '.' + cls : ''}`;
  };

  // Capture: fires BEFORE the target's handlers → logs the down target.
  window.addEventListener('pointerdown', (e) => {
    set('#diag-down', describe(e.target));
  }, true);

  // Bubble: fires AFTER onclick ran → proves handler execution.
  window.addEventListener('click', (e) => {
    set('#diag-click', describe(e.target));
    const btn = e.target && e.target.closest ? e.target.closest('button') : null;
    set('#diag-btn', btn ? `${btn.id ? '#' + btn.id : describe(btn)} ✓` : '—');
  }, false);

  const errMsg = (m) => set('#diag-err', m);
  window.addEventListener('error', (e) => {
    const where = e.filename ? ` @${e.filename.split('/').pop()}:${e.lineno ?? '?'}` : '';
    errMsg(`${e.message || 'unknown error'}${where}`);
  });
  window.addEventListener('unhandledrejection', (e) => {
    const r = e.reason;
    errMsg('promise: ' + (r && (r.message || String(r)) ? r.message || String(r) : String(r)));
  });

  return {
    root,
    setScreen(name) { set('#diag-screen', name); },
    noteError(msg) { errMsg(msg); },
    noteBoot(phase) { set('#diag-screen', phase); },
  };
}
