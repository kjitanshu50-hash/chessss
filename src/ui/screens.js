// BLOCKVERSE — UI screens (home, level map, HUD, modals).
// All screens are rendered as HTML/CSS overlays on top of the 3D canvas.

import { LEVELS, CHAPTERS, getChapter, objectiveText } from '../data/levels.js';
import { isLevelUnlocked, totalStars } from '../services/storage.js';
import { audio } from '../core/audio.js';

const ui = () => document.getElementById('ui');

export function clearUI() {
  ui().innerHTML = '';
}

export function toast(msg, ms = 2200) {
  let el = ui().querySelector('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    ui().appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), ms);
}

// ---------------- HOME ----------------
export function renderHome(save, cb) {
  clearUI();
  const el = document.createElement('div');
  el.className = 'screen';
  el.innerHTML = `
    <div class="logo">BLOCKVERSE</div>
    <div class="logo-sub">3D Block Puzzle</div>

    <div class="profile-row">
      <div class="avatar">🧩</div>
      <div class="profile-name">${escapeHtml(save.profile.name)}</div>
      <div class="coin-chip">🪙 <span>${save.profile.coins}</span></div>
    </div>

    <div class="home-actions">
      <button class="btn btn-primary" id="btn-classic">▶&nbsp; Play Classic</button>
      <button class="btn btn-adventure" id="btn-adventure">🗺️&nbsp; Adventure Mode</button>
      <button class="btn btn-campaign" id="btn-campaign">🏆&nbsp; Campaign Mode</button>
    </div>

    <div class="daily-card" id="btn-daily">
      <div class="emoji">📅</div>
      <div>
        <div class="title">Daily Challenge</div>
        <div class="sub">New puzzle every day</div>
      </div>
      <div class="badge">SOON</div>
    </div>

    <div class="home-footer">
      <div class="best-chip">Classic Best&nbsp; <b>${save.classicBest.toLocaleString()}</b></div>
      <button class="icon-btn" id="btn-leaderboard" title="Leaderboard">🏆</button>
      <button class="icon-btn" id="btn-settings" title="Settings">⚙️</button>
    </div>
  `;
  ui().appendChild(el);

  el.querySelector('#btn-classic').onclick = () => { audio.click(); cb.onPlayClassic?.(); };
  el.querySelector('#btn-adventure').onclick = () => { audio.click(); cb.onPlayAdventure?.(); };
  el.querySelector('#btn-campaign').onclick = () => { audio.click(); cb.onPlayCampaign?.(); };
  el.querySelector('#btn-settings').onclick = () => { audio.click(); cb.onOpenSettings?.(); };
  el.querySelector('#btn-leaderboard').onclick = () => { audio.click(); cb.onOpenLeaderboard?.(); };
  el.querySelector('#btn-daily').onclick = () => {
    audio.click();
    toast('Daily Challenge arrives in Phase 2 📅');
  };
}

// ---------------- LEVEL SELECT ----------------
export function renderLevelSelect(save, cb) {
  clearUI();
  const el = document.createElement('div');
  el.className = 'screen';
  el.innerHTML = `
    <div class="map-header">
      <button class="icon-btn" id="btn-back">←</button>
      <h1>Adventure</h1>
      <div class="star-total">⭐ ${totalStars(save)}</div>
    </div>
    <div class="map-scroll" id="map-scroll">
      <div class="map-track" id="map-track"></div>
    </div>
  `;
  ui().appendChild(el);

  el.querySelector('#btn-back').onclick = () => { audio.click(); cb.onBack(); };

  const track = el.querySelector('#map-track');
  const NODE_GAP = 96;
  const trackHeight = LEVELS.length * NODE_GAP + 60;
  track.style.height = trackHeight + 'px';

  // Node positions: winding path (bottom = level 1).
  const positions = LEVELS.map((lvl, i) => {
    const fromBottom = LEVELS.length - 1 - i;
    const x = 50 + Math.sin(i * 0.85) * 28;
    const y = trackHeight - 50 - fromBottom * NODE_GAP;
    return { lvl, x, y };
  });

  // SVG path connecting the nodes.
  const pts = positions.map((p) => `${(p.x / 100) * 100},${p.y}`);
  let d = `M ${pts[0]}`;
  for (let i = 1; i < positions.length; i++) {
    const prev = positions[i - 1];
    const cur = positions[i];
    const midY = (prev.y + cur.y) / 2;
    d += ` C ${(prev.x / 100) * 100},${midY} ${(cur.x / 100) * 100},${midY} ${(cur.x / 100) * 100},${cur.y}`;
  }
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'map-path');
  svg.setAttribute('viewBox', `0 0 100 ${trackHeight}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'rgba(255,255,255,0.22)');
  path.setAttribute('stroke-width', '3');
  path.setAttribute('stroke-dasharray', '1 9');
  path.setAttribute('stroke-linecap', 'round');
  svg.appendChild(path);
  track.appendChild(svg);

  // Chapter banners between chapters.
  for (const ch of CHAPTERS) {
    const first = positions.find((p) => p.lvl.chapter === ch.id);
    if (!first) continue;
    const banner = document.createElement('div');
    banner.className = 'chapter-banner';
    banner.style.position = 'absolute';
    banner.style.left = '50%';
    banner.style.transform = 'translateX(-50%)';
    banner.style.top = (first.y - NODE_GAP * 0.85) + 'px';
    banner.innerHTML = `<h2>Chapter ${ch.id}: ${ch.name}</h2><p>${ch.subtitle}</p>`;
    track.appendChild(banner);
  }

  // Level nodes.
  const unlockedMax = Math.max(...LEVELS.filter((l) => isLevelUnlocked(save, l.id)).map((l) => l.id), 0);
  for (const { lvl, x, y } of positions) {
    const progress = save.levelProgress[lvl.id];
    const unlocked = isLevelUnlocked(save, lvl.id);
    const node = document.createElement('button');
    node.className = 'level-node' + (progress ? ' completed' : '') + (!unlocked ? ' locked' : '') + (lvl.id === unlockedMax && !progress ? ' current' : '');
    node.style.left = x + '%';
    node.style.top = y + 'px';
    node.innerHTML = unlocked
      ? `${lvl.id}${progress ? `<span class="node-stars">${'⭐'.repeat(progress.stars)}${'☆'.repeat(3 - progress.stars)}</span>` : ''}`
      : '🔒';
    node.title = lvl.name;
    if (unlocked) {
      node.onclick = () => { audio.click(); cb.onSelectLevel(lvl.id); };
    }
    track.appendChild(node);
  }

  // Scroll to the current level.
  requestAnimationFrame(() => {
    const current = track.querySelector('.level-node.current') || track.querySelector('.level-node.completed:last-of-type');
    const scroll = el.querySelector('#map-scroll');
    if (current) {
      scroll.scrollTop = Math.max(0, current.offsetTop - scroll.clientHeight / 2);
    } else {
      scroll.scrollTop = scroll.scrollHeight;
    }
  });
}

// ---------------- HUD ----------------
export function renderHUD({ mode, level, best }) {
  clearUI();
  const el = document.createElement('div');
  el.className = 'hud';
  const isAdventure = mode === 'adventure';
  el.innerHTML = `
    <div class="hud-top">
      <button class="icon-btn" id="hud-pause">⏸</button>
      <div class="score-box">
        <div class="label">${isAdventure ? 'Score' : 'Score'}</div>
        <div class="value" id="hud-score">0</div>
        <div class="sub" id="hud-sub">${isAdventure ? '' : 'Best ' + (best || 0).toLocaleString()}</div>
      </div>
      <div class="score-box" id="hud-moves-box" style="display:none">
        <div class="label">Moves</div>
        <div class="value" id="hud-moves">–</div>
      </div>
    </div>
    <div class="objective-row" id="hud-objectives"></div>
    <div class="combo-pop" id="hud-combo"></div>
    <div class="score-float" id="hud-float"></div>
  `;
  ui().appendChild(el);

  const hud = {
    el,
    onPause: null,
    setScore(n) { el.querySelector('#hud-score').textContent = n.toLocaleString(); },
    setSub(t) { el.querySelector('#hud-sub').textContent = t; },
    setMoves(left) {
      const box = el.querySelector('#hud-moves-box');
      if (left === null || left === undefined) { box.style.display = 'none'; return; }
      box.style.display = '';
      const v = el.querySelector('#hud-moves');
      v.textContent = left;
      v.style.color = left <= 3 ? '#ff5b6a' : '';
    },
    setObjectives(list) {
      const row = el.querySelector('#hud-objectives');
      row.innerHTML = list.map((o) =>
        `<div class="objective-chip ${o.done ? 'done' : ''}">${o.icon} ${o.label} <span class="prog">${o.done ? '✓' : o.progress}</span></div>`
      ).join('');
    },
    showCombo(combo, lines) {
      const c = el.querySelector('#hud-combo');
      c.textContent = combo > 1 ? `COMBO ×${combo}!` : (lines > 1 ? `${lines} LINES!` : '');
      if (!c.textContent) return;
      c.classList.remove('show');
      void c.offsetWidth;
      c.classList.add('show');
    },
    showFloat(points) {
      const f = el.querySelector('#hud-float');
      f.textContent = `+${points.toLocaleString()}`;
      f.classList.remove('show');
      void f.offsetWidth;
      f.classList.add('show');
    },
  };
  el.querySelector('#hud-pause').onclick = () => { audio.click(); hud.onPause?.(); };
  return hud;
}

// ---------------- MODALS ----------------
export function showModal(html) {
  closeModal();
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<div class="modal">${html}</div>`;
  ui().appendChild(backdrop);
  return backdrop;
}

export function closeModal() {
  ui().querySelectorAll('.modal-backdrop').forEach((m) => m.remove());
}

export function showLevelIntro(level, onStart) {
  const objs = level.objectives.map((o) => `<div>🎯 ${objectiveText(o)}</div>`).join('');
  const moves = level.moveLimit ? `<div>👆 ${level.moveLimit} moves</div>` : '';
  const stars = level.starThresholds.map((t) => `<div>⭐ ${t.toLocaleString()}</div>`).join('');
  const m = showModal(`
    <h2>Level ${level.id}</h2>
    <div class="subtitle">${level.name} · Chapter ${level.chapter}: ${getChapter(level.chapter).name}</div>
    <div style="display:flex;flex-direction:column;gap:8px;font-weight:800;font-size:15px;margin:10px 0">
      ${objs}${moves}
    </div>
    <div style="display:flex;justify-content:center;gap:14px;color:var(--text-dim);font-size:12.5px;font-weight:800">
      ${stars}
    </div>
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-start">▶ Start</button>
      <button class="btn btn-ghost" id="m-cancel">Back</button>
    </div>
  `);
  m.querySelector('#m-start').onclick = () => { audio.click(); closeModal(); onStart(); };
  m.querySelector('#m-cancel').onclick = () => { audio.click(); closeModal(); };
}

export function showPause({ onResume, onRestart, onQuit }) {
  const m = showModal(`
    <h2>Paused</h2>
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-resume">▶ Resume</button>
      <button class="btn btn-ghost" id="m-restart">↻ Restart</button>
      <button class="btn btn-ghost" id="m-quit">🏠 Quit to Home</button>
    </div>
  `);
  m.querySelector('#m-resume').onclick = () => { audio.click(); closeModal(); onResume(); };
  m.querySelector('#m-restart').onclick = () => { audio.click(); closeModal(); onRestart(); };
  m.querySelector('#m-quit').onclick = () => { audio.click(); closeModal(); onQuit(); };
}

export function showGameOver({ score, best, isNewBest, onRetry, onHome }) {
  const m = showModal(`
    <h2>Game Over</h2>
    <div class="subtitle">${isNewBest ? '🎉 New best score!' : 'No moves left'}</div>
    <div class="stat-grid">
      <div class="stat-cell"><div class="label">Score</div><div class="value">${score.toLocaleString()}</div></div>
      <div class="stat-cell"><div class="label">Best</div><div class="value">${best.toLocaleString()}</div></div>
    </div>
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-retry">↻ Play Again</button>
      <button class="btn btn-ghost" id="m-home">🏠 Home</button>
    </div>
  `);
  m.querySelector('#m-retry').onclick = () => { audio.click(); closeModal(); onRetry(); };
  m.querySelector('#m-home').onclick = () => { audio.click(); closeModal(); onHome(); };
}

export function showLevelComplete({ level, stars, score, reward, isReplay, onNext, onReplay, onMap }) {
  const starHtml = [1, 2, 3].map((i) =>
    `<span class="star ${i <= stars ? 'earned' : ''}" style="animation-delay:${0.15 + i * 0.18}s">⭐</span>`).join('');
  const m = showModal(`
    <h2>Level Complete!</h2>
    <div class="big-stars">${starHtml}</div>
    <div class="stat-grid">
      <div class="stat-cell"><div class="label">Score</div><div class="value">${score.toLocaleString()}</div></div>
      <div class="stat-cell"><div class="label">Reward</div><div class="value">🪙 ${reward}</div></div>
    </div>
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-next">${isReplay ? '↻ Replay' : '▶ Next Level'}</button>
      <div class="row">
        <button class="btn btn-ghost btn-small" id="m-map">🗺️ Map</button>
        <button class="btn btn-ghost btn-small" id="m-home">🏠 Home</button>
      </div>
    </div>
  `);
  m.querySelector('#m-next').onclick = () => { audio.click(); closeModal(); onNext(); };
  m.querySelector('#m-map').onclick = () => { audio.click(); closeModal(); onMap(); };
  m.querySelector('#m-home').onclick = () => { audio.click(); closeModal(); onHome(); };
}

export function showLevelFailed({ level, onRetry, onMap }) {
  const m = showModal(`
    <h2>Out of Moves</h2>
    <div class="subtitle">Level ${level.id} — ${level.name}</div>
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-retry">↻ Try Again</button>
      <button class="btn btn-ghost" id="m-map">🗺️ Level Map</button>
    </div>
  `);
  m.querySelector('#m-retry').onclick = () => { audio.click(); closeModal(); onRetry(); };
  m.querySelector('#m-map').onclick = () => { audio.click(); closeModal(); onMap(); };
}

export function showSettings(save, onChange) {
  const s = save.settings;
  const m = showModal(`
    <h2>Settings</h2>
    <div style="text-align:left">
      <div class="setting-row"><span>🔊 Sound FX</span><button class="toggle ${s.sound ? 'on' : ''}" data-k="sound"></button></div>
      <div class="setting-row"><span>🎵 Music</span><button class="toggle ${s.music ? 'on' : ''}" data-k="music"></button></div>
      <div class="setting-row"><span>📳 Haptics</span><button class="toggle ${s.haptics ? 'on' : ''}" data-k="haptics"></button></div>
    </div>
    <div class="modal-actions">
      <button class="btn btn-ghost" id="m-reset">🗑️ Reset Progress</button>
      <button class="btn btn-primary" id="m-close">Done</button>
    </div>
  `);
  m.querySelectorAll('.toggle').forEach((t) => {
    t.onclick = () => {
      const k = t.dataset.k;
      save.settings[k] = !save.settings[k];
      t.classList.toggle('on', save.settings[k]);
      audio.click();
      onChange();
    };
  });
  m.querySelector('#m-reset').onclick = () => {
    if (confirm('Reset all progress, coins and best scores?')) {
      onChange(true);
      closeModal();
    }
  };
  m.querySelector('#m-close').onclick = () => { audio.click(); closeModal(); };
}

export function showLeaderboard(rows, onClose) {
  const body = rows.length
    ? rows.slice(0, 10).map((r, i) => `
        <div class="lb-row">
          <div class="rank">${['🥇', '🥈', '🥉'][i] || i + 1}</div>
          <div class="name">${escapeHtml(r.display_name || 'Player')}</div>
          <div class="score">${Number(r.best_score).toLocaleString()}</div>
        </div>`).join('')
    : '<div class="lb-empty">No scores yet — be the first on the board! 🏆</div>';
  const m = showModal(`
    <h2>🏆 Leaderboard</h2>
    <div class="subtitle">Classic Mode · Top Players</div>
    <div class="leaderboard-list">${body}</div>
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-close">Close</button>
    </div>
  `);
  m.querySelector('#m-close').onclick = () => { audio.click(); closeModal(); onClose?.(); };
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ---------------- CAMPAIGN (Phase 3: 200 levels / 10 chapters) ----------------
import {
  CHAPTERS as CAMPAIGN_CHAPTERS, LEVELS as CAMPAIGN_LEVELS,
} from '../data/campaign.js';
import {
  isLevelUnlocked as campaignLevelUnlocked,
  chapterStars, totalCampaignStars as calcCampaignStars, starMetricLabel,
} from '../core/campaign.js';

const CAMPAIGN_CHAPTER_ORDER = CAMPAIGN_CHAPTERS.map((c) => c.id);

export function showCampaignMap(save, cb) {
  clearUI();
  const el = document.createElement('div');
  el.className = 'screen';
  const total = calcCampaignStars(save);
  el.innerHTML = `
    <div class="map-header">
      <button class="icon-btn" id="btn-back">←</button>
      <h1>Campaign</h1>
      <div class="star-total">⭐ ${total}</div>
    </div>
    <div class="map-scroll" id="map-scroll">
      <div class="map-track" id="map-track"></div>
    </div>
  `;
  ui().appendChild(el);

  el.querySelector('#btn-back').onclick = () => { audio.click(); cb.onBack(); };

  const track = el.querySelector('#map-track');
  const NODE_GAP = 74;
  const trackHeight = CAMPAIGN_LEVELS.length * NODE_GAP + 180;
  track.style.height = trackHeight + 'px';

  const chapterOfLevel = {};
  CAMPAIGN_LEVELS.forEach((lvl, i) => { chapterOfLevel[lvl.id] = { x: 50 + Math.sin(i * 0.62) * 26, y: trackHeight - 60 - i * NODE_GAP }; });

  // Chapter banners between chapters.
  CAMPAIGN_CHAPTERS.forEach((ch) => {
    const firstIdx = CAMPAIGN_LEVELS.findIndex((l) => l.chapterId === ch.id);
    if (firstIdx < 0) return;
    const pos = chapterOfLevel[CAMPAIGN_LEVELS[firstIdx].id];
    const banner = document.createElement('div');
    banner.className = 'chapter-banner campaign-banner';
    banner.style.top = (pos.y - NODE_GAP * 0.95) + 'px';
    const bossId = ch.unlock?.requiresBoss;
    const bossDone = bossId ? Boolean(save?.campaign?.levelProgress?.[bossId]) : true;
    banner.innerHTML = `
      <h2>Ch ${ch.number} · ${ch.name}</h2>
      <p>${(ch.unlock && ch.unlock.requiresChapter && !bossDone) ? '🔒 lock in next' : ''}${ch.focus} · ${chapterStars(save, ch.id)}★</p>`;
    track.appendChild(banner);
  });

  // SVG path.
  const pts = CAMPAIGN_LEVELS.map((lvl) => {
    const p = chapterOfLevel[lvl.id];
    return `${p.x},${p.y}`;
  });
  let d = `M ${pts[0]}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1].split(',').map(Number);
    const cur = pts[i].split(',').map(Number);
    const midY = (prev[1] + cur[1]) / 2;
    d += ` C ${prev[0]},${midY} ${cur[0]},${midY} ${cur[0]},${cur[1]}`;
  }
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'map-path');
  svg.setAttribute('viewBox', `0 0 100 ${trackHeight}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'rgba(255,255,255,0.22)');
  path.setAttribute('stroke-width', '3');
  path.setAttribute('stroke-dasharray', '1 9');
  path.setAttribute('stroke-linecap', 'round');
  svg.appendChild(path);
  track.appendChild(svg);

  // Nodes.
  const unlockedMax = [...CAMPAIGN_LEVELS].reverse().find((l) => campaignLevelUnlocked(save, l.id));
  for (const lvl of CAMPAIGN_LEVELS) {
    const unlocked = campaignLevelUnlocked(save, lvl.id);
    const prog = save?.campaign?.levelProgress?.[lvl.id];
    const pos = chapterOfLevel[lvl.id];
    const node = document.createElement('button');
    node.className = 'level-node campaign-node'
      + (prog ? ' completed' : '')
      + (!unlocked ? ' locked' : '')
      + (lvl.id === unlockedMax?.id && !prog ? ' current' : '');
    node.style.left = pos.x + '%';
    node.style.top = pos.y + 'px';
    node.innerHTML = unlocked
      ? `${lvl.id.replace('ch', '').replace('-l', '·')}${prog ? `<span class="node-stars">${'⭐'.repeat(prog.stars)}${'☆'.repeat(3 - prog.stars)}</span>` : ''}`
      : '🔒';
    node.title = lvl.title;
    if (unlocked) node.onclick = () => { audio.click(); cb.onSelectLevel(lvl.id); };
    track.appendChild(node);
  }

  requestAnimationFrame(() => {
    const current = track.querySelector('.level-node.current') || track.querySelector('.level-node.completed');
    const scroll = el.querySelector('#map-scroll');
    if (current) scroll.scrollTop = Math.max(0, current.offsetTop - scroll.clientHeight / 2);
    else scroll.scrollTop = scroll.scrollHeight;
  });
}

export function showCampaignIntro(level, onStart, onBack) {
  const ch = level.chapter;
  const direction = level.stars.direction === 'lowerIsBetter' ? '≤' : '≥';
  const stars = level.stars.tiers.slice().sort((a, b) => a.stars - b.stars)
    .map((t) => `${t.stars === 3 ? '★★★' : t.stars === 2 ? '★★' : '★'}: ${direction} ${t.threshold}`)
    .join(' · ');
  const m = showModal(`
    <h2>Ch ${ch.number} · ${level.title}</h2>
    <div class="subtitle">Level ${level.slotInChapter} of ${ch.levelIds.length} · ${ch.name}</div>
    <div class="campaign-objective">🎯 ${escapeHtml(level.ux.objectiveText || '')}</div>
    <div class="campaign-thresholds">${stars} (${starMetricLabel(level.stars)})</div>
    <div class="campaign-budget">🧩 Limited to ${level.maxPieces} pieces</div>
    ${level.ux.tipText ? `<div class="campaign-tip">💡 ${escapeHtml(level.ux.tipText)}</div>` : ''}
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-start">▶ Start</button>
      <button class="btn btn-ghost" id="m-cancel">Back</button>
    </div>
  `);
  m.querySelector('#m-start').onclick = () => { audio.click(); closeModal(); onStart(); };
  m.querySelector('#m-cancel').onclick = () => { audio.click(); closeModal(); onBack(); };
}

export function showCampaignComplete({ level, stars, reward, isReplay, onNext, onReplay, hasNext, onMap }) {
  const starHtml = [1, 2, 3].map((i) =>
    `<span class="star ${i <= stars ? 'earned' : ''}" style="animation-delay:${0.15 + i * 0.18}s">⭐</span>`).join('');
  const m = showModal(`
    <h2>Complete!</h2>
    <div class="big-stars">${starHtml}</div>
    <div class="stat-grid">
      <div class="stat-cell"><div class="label">Level</div><div class="value">Ch ${level.chapter.number} · ${escapeHtml(level.title)}</div></div>
      <div class="stat-cell"><div class="label">Reward</div><div class="value">🪙 ${reward}</div></div>
    </div>
    <div class="modal-actions">
      ${hasNext ? `<button class="btn btn-primary" id="m-next">▶ Next Level</button>` : `<button class="btn btn-primary" id="m-next">🏁 Finish Campaign</button>`}
      <div class="row">
        <button class="btn btn-ghost btn-small" id="m-map">🗺️ Map</button>
        <button class="btn btn-ghost btn-small" id="m-replay">↻ Replay</button>
      </div>
    </div>
  `);
  m.querySelector('#m-next').onclick = () => { audio.click(); closeModal(); onNext(); };
  m.querySelector('#m-map').onclick = () => { audio.click(); closeModal(); onMap(); };
  m.querySelector('#m-replay').onclick = () => { audio.click(); closeModal(); onReplay(); };
}

export function showCampaignFailed({ level, reason, onRetry, onMap }) {
  const titles = {
    'zone-intrusion': 'Zone violated',
    'over-cleared': 'Over-cleared',
    'budget-exhausted': 'Out of pieces',
    'top-out': 'Topped out',
    'objective-failed': 'Failed',
  };
  const m = showModal(`
    <h2>${titles[reason] || 'Failed'}</h2>
    <div class="subtitle">Ch ${level.chapter.number} · ${level.title}</div>
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-retry">↻ Try Again</button>
      <button class="btn btn-ghost" id="m-map">🗺️ Map</button>
    </div>
  `);
  m.querySelector('#m-retry').onclick = () => { audio.click(); closeModal(); onRetry(); };
  m.querySelector('#m-map').onclick = () => { audio.click(); closeModal(); onMap(); };
}

export function renderCampaignHUD({ level }) {
  clearUI();
  const el = document.createElement('div');
  el.className = 'hud campaign-hud';
  const metric = starMetricLabel(level.stars);
  const three = level.stars.tiers.find((t) => t.stars === 3);
  const direction = level.stars.direction === 'lowerIsBetter' ? '≤' : '≥';
  el.innerHTML = `
    <div class="hud-top">
      <button class="icon-btn" id="hud-pause">⏸</button>
      <div class="score-box">
        <div class="label">Pieces</div>
        <div class="value" id="hud-pieces">0/${level.maxPieces}</div>
        <div class="sub">left <b id="hud-pieces-left">${level.maxPieces}</b></div>
      </div>
      <div class="score-box" id="hud-lines-box">
        <div class="label">Lines</div>
        <div class="value" id="hud-lines">0</div>
        <div class="sub">combo <b id="hud-combo-v">0</b></div>
      </div>
    </div>
    <div class="objective-row" id="hud-objectives">
      <div class="objective-chip">🎯 ${escapeHtml(level.ux.objectiveText || 'Complete the level')}</div>
      <div class="objective-chip">⭐ 3★ ${direction} ${three?.threshold ?? '—'} ${metric}</div>
    </div>
    <div class="combo-pop" id="hud-combo"></div>
  `;
  ui().appendChild(el);

  const hud = {
    el,
    onPause: null,
    setPieces(used, total) {
      el.querySelector('#hud-pieces').textContent = `${used}/${total}`;
      const left = Math.max(0, total - used);
      el.querySelector('#hud-pieces-left').textContent = left;
      el.querySelector('#hud-pieces-left').style.color = left <= 3 ? '#ff5b6a' : '';
    },
    setLines(n) { el.querySelector('#hud-lines').textContent = n; },
    setCombo(c) { el.querySelector('#hud-combo-v').textContent = c; },
    showCombo(combo, lines) {
      const c = el.querySelector('#hud-combo');
      c.textContent = combo > 1 ? `COMBO ×${combo}!` : (lines > 1 ? `${lines} LINES!` : '');
      if (!c.textContent) return;
      c.classList.remove('show'); void c.offsetWidth; c.classList.add('show');
    },
  };
  el.querySelector('#hud-pause').onclick = () => { audio.click(); hud.onPause?.(); };
  return hud;
}
