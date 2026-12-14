/* Magnata — núcleo da interface: navegação, barra superior, modais, toasts, pôsteres, logotipos, tempo */
'use strict';
const UI = window.UI = { screen: 'dash', params: {}, modals: [], playing: false, speed: 1, A: {}, I: {}, S: {}, timer: null, lastAuto: 0 };
const h = U.esc;
UI.money = (v, o) => E.money(v, o);
UI.$ = s => document.querySelector(s);

// ---------- ícones (emoji consistentes) ----------
UI.NAV = () => {
  const m = G.mode; const y = E.year(); const items = [];
  items.push(['dash', '◆', 'Painel']);
  if (m === 'author') { items.push(['author', '✍️', 'Minha carreira'], ['projects', '🎞️', 'Minhas obras'], ['talent', '⭐', 'Talentos']); }
  else {
    items.push(['projects', '🎞️', 'Produções'], ['talent', '⭐', 'Talentos']);
    if (m === 'heroes') items.push(['heroes', '🦸', 'Universo']);
    if (m === 'producer') items.push(['pitches', '📨', 'Pedidos']);
    if (['studio', 'producer', 'heroes'].includes(m)) items.push(['boxoffice', '🎟️', 'Bilheteria']);
    if (G.tv || (m === 'studio' && E.hasTV(G.country, y))) items.push(['tv', '📡', 'Emissora']);
    if (G.stream || (m === 'studio' && y >= 2007)) items.push(['stream', '▶️', 'Streaming']);
    items.push(['market', '🛒', 'Mercado']);
  }
  items.push(['awards', '🏆', 'Prêmios'], ['finance', '💰', 'Finanças'], ['news', '📰', 'Notícias'], ['settings', '⚙️', 'Ajustes']);
  return items;
};

// ---------- utilidades visuais ----------
UI.colorOf = s => { const hh = U.hashStr(String(s)) % 360; return `hsl(${hh} 62% 52%)`; };
UI.avatar = (p, cls = '') => {
  if (!p) return `<div class="avatar ${cls}" style="background:#333">?</div>`;
  const c1 = UI.colorOf(p.id + 'a'), c2 = UI.colorOf(p.id + 'b');
  return `<div class="avatar ${cls}" style="background:linear-gradient(135deg,${c1},${c2})">${h(U.initials(p.name))}</div>`;
};
UI.flag = c => E.flagOf(c);
UI.stars = v => `<span class="stars">${E.starStr(v)}</span>`;
UI.tone = r => /Fenômeno|Aclamado|Sucesso|Sleeper|Cult|Lucro/.test(r || '') ? 'good' : /Fracasso|Massacrado|Desastre|Prejuízo|Pouco/.test(r || '') ? 'bad' : 'info';
UI.phaseTag = p => {
  const map = { dev: 'info', pre: 'info', shoot: 'warn', post: 'acc', ready: 'good', release: 'warn', running: 'good', done: '', cancelled: 'bad' };
  return `<span class="tag ${map[p.phase] || ''}">${h(E.PHASE_NAMES[p.phase] || p.phase)}</span>`;
};

// pôster procedural
UI.poster = (p, size = 'md') => {
  const g = D.G[p.genre] || D.GENRES[3]; const [c1, c2, c3] = g.pal; const s = U.hashStr(p.id || p.title || 'x');
  const r = U.mulberry32(s); const W = 200, H = 300;
  const title = String(p.title || 'Sem título').toUpperCase();
  const words = title.split(' '); const lines = []; let cur = '';
  words.forEach(w => { if ((cur + ' ' + w).trim().length > 13 && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); if (cur) lines.push(cur);
  const fs = lines.length > 3 ? 24 : lines.length > 2 ? 30 : 36;
  const comp = s % 6; let art = '';
  const id = 'pg' + (s % 1e6);
  if (comp === 0) art = `<circle cx="${60 + r() * 80}" cy="${80 + r() * 60}" r="${50 + r() * 40}" fill="${c3}" opacity=".9"/><path d="M0 ${200 + r() * 30} L${50 + r() * 40} ${150 + r() * 30} L${110 + r() * 30} ${190} L${160} ${140 + r() * 30} L200 ${180} L200 300 L0 300Z" fill="${c2}" opacity=".95"/>`;
  else if (comp === 1) { for (let i = 0; i < 7; i++) art += `<rect x="${-40 + i * 40}" y="-20" width="18" height="360" fill="${i % 2 ? c3 : c1}" opacity=".35" transform="rotate(${18 + r() * 6} 100 150)"/>`; art += `<circle cx="100" cy="120" r="54" fill="none" stroke="${c3}" stroke-width="6"/>`; }
  else if (comp === 2) { art = `<path d="M100 40 C ${150 + r() * 30} 90, ${150} 170, 100 230 C ${50} 170, ${50 - r() * 30} 90, 100 40Z" fill="${c3}" opacity=".85"/><circle cx="100" cy="128" r="22" fill="${c2}"/>`; }
  else if (comp === 3) { for (let i = 0; i < 14; i++) art += `<circle cx="${r() * 200}" cy="${r() * 220}" r="${2 + r() * 16}" fill="${i % 3 ? c3 : '#fff'}" opacity="${.2 + r() * .6}"/>`; art += `<path d="M70 230 Q100 ${120 + r() * 30} 130 230Z" fill="${c2}"/><circle cx="100" cy="${140 + r() * 10}" r="12" fill="${c2}"/>`; }
  else if (comp === 4) { art = `<rect x="20" y="30" width="160" height="190" rx="4" fill="none" stroke="${c3}" stroke-width="3"/><path d="M20 220 L100 ${60 + r() * 40} L180 220Z" fill="${c3}" opacity=".7"/><path d="M60 220 L100 ${130 + r() * 30} L140 220Z" fill="${c2}"/>`; }
  else { for (let i = 0; i < 5; i++) art += `<circle cx="100" cy="125" r="${20 + i * 22}" fill="none" stroke="${i % 2 ? c3 : c1}" stroke-width="${3 + r() * 6}" opacity="${.9 - i * .14}"/>`; }
  const sub = p.director && window.G ? (E.person(p.director) || {}).name : '';
  const t = lines.map((l, i) => `<text x="100" y="${H - 34 - (lines.length - 1 - i) * (fs * .92)}" text-anchor="middle" font-family="Bebas Neue, Inter" font-size="${fs}" fill="#fff" letter-spacing="1">${h(l)}</text>`).join('');
  const yr = p.year || (window.G ? (p.bo ? E.year(p.bo.startT) : p.airStart ? E.year(p.airStart) : E.year()) : '');
  return `<div class="poster ${size}"><svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient><filter id="${id}n"><feTurbulence baseFrequency=".9" numOctaves="2" seed="${s % 97}"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .07 0"/></filter></defs><rect width="200" height="300" fill="url(#${id})"/>${art}<rect width="200" height="300" fill="url(#${id}s)"/><rect width="200" height="300" filter="url(#${id}n)"/>${sub ? `<text x="100" y="22" text-anchor="middle" font-family="Inter" font-size="8" font-weight="700" letter-spacing="2" fill="#fff" opacity=".85">UM FILME DE ${h(sub.toUpperCase())}</text>` : ''}${t}<text x="100" y="${H - 14}" text-anchor="middle" font-family="Inter" font-size="7" letter-spacing="2" fill="#fff" opacity=".7">${h((G ? G.company.name : '').toUpperCase())} · ${yr}</text></svg></div>`;
};
// logotipo da empresa
UI.EMBLEMS = {
  star: '<path d="M50 14 L59 40 L87 40 L64 57 L73 84 L50 67 L27 84 L36 57 L13 40 L41 40Z" fill="#fff"/>',
  reel: '<circle cx="50" cy="50" r="32" fill="none" stroke="#fff" stroke-width="6"/><circle cx="50" cy="32" r="7" fill="#fff"/><circle cx="50" cy="68" r="7" fill="#fff"/><circle cx="32" cy="50" r="7" fill="#fff"/><circle cx="68" cy="50" r="7" fill="#fff"/><circle cx="50" cy="50" r="4" fill="#fff"/>',
  crown: '<path d="M18 70 L22 34 L38 50 L50 24 L62 50 L78 34 L82 70Z" fill="#fff"/><rect x="18" y="74" width="64" height="8" rx="3" fill="#fff"/>',
  mountain: '<path d="M10 78 L38 34 L52 54 L64 40 L90 78Z" fill="#fff"/><circle cx="72" cy="26" r="8" fill="#fff"/>',
  globe: '<circle cx="50" cy="50" r="32" fill="none" stroke="#fff" stroke-width="5"/><ellipse cx="50" cy="50" rx="14" ry="32" fill="none" stroke="#fff" stroke-width="4"/><path d="M18 50 H82 M24 34 H76 M24 66 H76" stroke="#fff" stroke-width="4"/>',
  bolt: '<path d="M56 10 L24 56 L46 56 L40 90 L76 40 L54 40Z" fill="#fff"/>',
  eye: '<path d="M10 50 Q50 14 90 50 Q50 86 10 50Z" fill="none" stroke="#fff" stroke-width="6"/><circle cx="50" cy="50" r="12" fill="#fff"/>',
  clap: '<rect x="18" y="40" width="64" height="40" rx="4" fill="#fff"/><path d="M18 30 L80 20 L82 32 L20 42Z" fill="#fff"/>',
  diamond: '<path d="M50 12 L86 50 L50 88 L14 50Z" fill="none" stroke="#fff" stroke-width="7"/><path d="M50 32 L68 50 L50 68 L32 50Z" fill="#fff"/>',
  letter: ''
};
UI.logo = (co, size = 44) => {
  co = co || (G && G.company) || { name: 'M', color: '#7C5CFF', emblem: 'star' };
  const em = UI.EMBLEMS[co.emblem] || '';
  const letter = co.emblem === 'letter' ? `<text x="50" y="66" text-anchor="middle" font-family="Bebas Neue" font-size="52" fill="#fff">${h(U.initials(co.name).slice(0, 2))}</text>` : '';
  return `<div class="logo-chip" style="width:${size}px;height:${size}px;background:linear-gradient(135deg,${co.color},color-mix(in srgb, ${co.color} 55%, #000))"><svg viewBox="0 0 100 100" width="${size * .78}" height="${size * .78}">${em}${letter}</svg></div>`;
};

// ---------- toasts ----------
UI.toast = (text, tone = 'info') => {
  if (UI.silent) return;
  const box = UI.$('.toasts'); if (!box) return;
  const icon = { good: '✨', bad: '⚠️', warn: '⚠️', decision: '🔔', boxoffice: '🎟️', awards: '🏆', tv: '📡', stream: '▶️', deal: '🤝', project: '🎬', talent: '⭐', company: '🏢', tip: '💡' }[tone] || '•';
  const cls = ['good', 'bad', 'warn', 'decision'].includes(tone) ? tone : '';
  const el = document.createElement('div'); el.className = 'toast ' + cls; el.innerHTML = `<span class="ic">${icon}</span><span>${h(text)}</span>`;
  el.onclick = () => { el.remove(); if (tone === 'decision') UI.go('dash'); };
  box.appendChild(el);
  while (box.children.length > 5) box.firstChild.remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, 5200);
};

// ---------- modais ----------
UI.modal = (render, opts = {}) => { UI.modals.push({ render, opts }); UI.drawModals(); };
UI.closeModal = () => { const m = UI.modals.pop(); if (m && m.opts.onClose) m.opts.onClose(); UI.drawModals(); };
UI.closeAll = () => { UI.modals = []; UI.drawModals(); };
UI.drawModals = () => {
  let root = UI.$('#modals'); if (!root) return;
  if (!UI.modals.length) { root.innerHTML = ''; return; }
  const scrolls = [...root.querySelectorAll('.modal')].map(m => m.scrollTop);
  const prev = scrolls.length;
  root.innerHTML = UI.modals.map((m, i) => {
    let r; try { r = m.render(); } catch (e) { console.error(e); r = { title: 'Erro', body: `<div class="note bad">${h(e.message)}</div>` }; }
    return `<div class="overlay" data-a="${i === UI.modals.length - 1 && !m.opts.sticky ? 'ovClose' : ''}" style="z-index:${50 + i}" ${i < prev ? 'data-still="1"' : ''}><div class="modal ${r.cls || m.opts.cls || ''}" data-stop="1">${r.raw ? r.body : `<div class="mh">${r.icon || ''}<div class="grow"><h2>${r.title || ''}</h2>${r.sub ? `<div class="muted small mt8">${r.sub}</div>` : ''}</div>${m.opts.noClose ? '' : '<button class="xbtn" data-a="closeModal">✕</button>'}</div>${r.pre || ''}<div class="mb">${r.body || ''}</div>${r.foot ? `<div class="mf">${r.foot}</div>` : ''}`}</div></div>`;
  }).join('');
  [...root.querySelectorAll('.modal')].forEach((m, i) => { if (scrolls[i]) m.scrollTop = scrolls[i]; });
};
UI.rerender = () => { if (UI.modals.length) UI.drawModals(); };
UI.confirm = (title, text, onYes, yesLabel = 'Confirmar') => UI.modal(() => ({ title, cls: 'narrow', body: `<p class="muted">${text}</p>`, foot: `<button class="btn" data-a="closeModal">Cancelar</button><button class="btn pri" data-a="confirmYes">${yesLabel}</button>` }), { onYes });
UI.A.confirmYes = () => { const m = UI.modals[UI.modals.length - 1]; const fn = m && m.opts.onYes; UI.closeModal(); if (fn) fn(); UI.refresh(); };
UI.A.closeModal = () => UI.closeModal();
UI.A.ovClose = (d, el, e) => { if (e.target === el) UI.closeModal(); };
UI.prompt = (title, label, value, onOk) => UI.modal(() => ({ title, cls: 'narrow', body: `<label class="lb">${label}</label><input class="inp" id="promptIn" value="${h(value || '')}" autofocus>`, foot: `<button class="btn" data-a="closeModal">Cancelar</button><button class="btn pri" data-a="promptOk">OK</button>` }), { onOk });
UI.A.promptOk = () => { const v = UI.$('#promptIn').value; const m = UI.modals[UI.modals.length - 1]; UI.closeModal(); m.opts.onOk(v); UI.refresh(); };

// ---------- shell ----------
UI.renderShell = () => {
  document.body.className = (G.settings.reduceMotion ? 'reduce ' : '') + (G.settings.theme === 'pb' ? 'pb' : '');
  UI.applyTheme(G.settings.theme);
  UI.$('#app').innerHTML = `<div class="shell"><aside class="side" id="side"></aside><header class="top" id="top"></header><main class="main" id="main"></main></div><div id="modals"></div><div class="toasts"></div>`;
  UI.renderSide(); UI.renderTop(); UI.renderMain();
};
UI.applyTheme = id => {
  const t = D.THEMES.find(x => x.id === id) || D.THEMES[0]; const r = document.documentElement.style;
  r.setProperty('--bg', t.bg); r.setProperty('--surface', t.surface); r.setProperty('--accent', t.accent); r.setProperty('--accent2', t.accent2); r.setProperty('--text', t.text);
};
UI.renderSide = () => {
  const el = UI.$('#side'); if (!el) return;
  const dec = G.inbox.length;
  el.innerHTML = `<div class="brand">${UI.logo(G.company, 40)}<div class="grow"><div class="nm">${h(G.company.name)}</div><div class="sub">${D.MODES.find(m => m.id === G.mode).name} · ${UI.flag(G.country)}</div></div></div>
  <button class="btn pri" style="margin:0 4px 10px" data-a="newProject">＋ Nova produção</button>
  ${UI.NAV().map(([id, ic, name]) => `<div class="nav ${UI.screen === id ? 'on' : ''}" data-a="go" data-s="${id}"><span class="ic">${ic}</span>${name}${id === 'dash' && dec ? `<span class="badge">${dec}</span>` : ''}${id === 'pitches' && G.pitches.length ? `<span class="badge" style="background:var(--accent)">${G.pitches.length}</span>` : ''}</div>`).join('')}
  <div class="grow"></div><div class="faint tiny" style="padding:10px">Magnata ${h(UI.VERSION)} · F11 tela cheia</div>`;
};
UI.renderTop = () => {
  const el = UI.$('#top'); if (!el) return;
  const d = E.dateOf(G.t); const wk = G.inbox.length;
  const lastW = G.history.weekly.slice(-12); const trend = lastW.map(w => w.cash);
  el.innerHTML = `<div class="date">${d.getDate()} ${U.MONTHS[d.getMonth()]} ${d.getFullYear()}<small>Semana ${E.week() + 1} de 52</small></div>
  <div class="timectl">
    <button data-a="adv" data-n="1" title="Avançar 1 semana (Espaço)">+1 semana</button>
    <button data-a="adv" data-n="4">+1 mês</button>
    <button data-a="adv" data-n="13">+3 meses</button>
    <button data-a="play" class="${UI.playing ? 'on' : ''}" title="Tocar/pausar (P)">${UI.playing ? '⏸ Pausar' : '▶ Tocar'}</button>
    <button data-a="speed" title="Velocidade">${['1×', '2×', '4×'][UI.speed - 1]}</button>
  </div>
  <div class="grow"></div>
  <div class="stat"><span class="k">Caixa</span><span class="v ${G.cash < 0 ? 'bad' : ''}">${UI.money(G.cash)}</span></div>
  <div class="stat"><span class="k">Reputação</span><span class="v">${Math.round(G.reputation)}<span class="small muted">/100</span></span></div>
  ${G.tv && G.tv.hist.length ? `<div class="stat"><span class="k">Ibope nobre</span><span class="v">${G.tv.hist[G.tv.hist.length - 1].prime.toFixed(1)}</span></div>` : ''}
  ${G.stream ? `<div class="stat"><span class="k">Assinantes</span><span class="v">${U.compact(E.streamSubs())}</span></div>` : ''}
  <div class="stat tooltip" data-tip="Decisões pendentes" style="cursor:pointer;min-width:0" data-a="go" data-s="dash"><span class="k">🔔</span><span class="v ${wk ? 'warn' : ''}">${wk}</span></div>
  <button class="btn sm" data-a="quickSave" title="Salvar (Ctrl+S)">💾</button>`;
};
UI.renderMain = () => {
  const el = UI.$('#main'); if (!el) return;
  const fn = UI.S[UI.screen] || UI.S.dash;
  const sc = el.scrollTop;
  const key = UI.screen + JSON.stringify(UI.params || {}); const anim = key !== UI._lastKey; UI._lastKey = key;
  try { el.innerHTML = `<div class="screen${anim ? '' : ' still'}">${fn(UI.params)}</div>`; }
  catch (e) { console.error(e); el.innerHTML = `<div class="screen"><div class="note bad">Erro ao desenhar a tela: ${h(e.message)}</div></div>`; }
  if (UI.keepScroll) el.scrollTop = sc; UI.keepScroll = false;
  if (UI.after) { const f = UI.after; UI.after = null; f(); }
};
UI.go = (s, params = {}) => { UI.screen = s; UI.params = params; UI.renderSide(); UI.renderMain(); UI.$('#main').scrollTop = 0; };
UI.refresh = (keep = true) => { if (!G || !UI.$('#main')) return; UI.keepScroll = keep; UI.renderSide(); UI.renderTop(); UI.renderMain(); UI.rerender(); };
UI.A.go = d => { if (d.s === 'tv' && !G.tv) return UI.go('tv'); UI.go(d.s); };
UI.A.tab = d => { UI.params = Object.assign({}, UI.params, { [d.k || 'tab']: d.v }); UI.keepScroll = true; UI.renderMain(); };

// ---------- tempo ----------
UI.advance = n => {
  if (!G) return;
  const decBefore = G.inbox.length;
  UI.silent = n > 4;
  try {
    for (let i = 0; i < n; i++) {
      E.tick();
      if (G.flags.bankrupt && !G.flags.bankruptShown) break;
      if (G.settings.pauseOnDecision !== false && G.inbox.length > decBefore && n > 1 && UI.playing === false && i < n - 1) { /* continua avançando mas avisa */ }
    }
  } catch (e) { console.error(e); UI.silent = false; UI.toast('Erro na simulação: ' + e.message, 'bad'); }
  UI.silent = false;
  if (n > 4) { const fresh = G.news.filter(x => x.t > G.t - n && x.kind !== 'world').slice(0, 3); fresh.reverse().forEach(x => UI.toast(x.text, x.kind)); }
  if (G.t - UI.lastAuto >= 13) { UI.lastAuto = G.t; E.autosave(); }
  if (G.flags.bankrupt && !G.flags.bankruptShown) { G.flags.bankruptShown = true; UI.stopPlay(); UI.gameOver(); }
  UI.refresh();
};
UI.A.adv = d => UI.advance(+d.n);
UI.A.play = () => { if (UI.playing) UI.stopPlay(); else UI.startPlay(); UI.renderTop(); };
UI.A.speed = () => { UI.speed = UI.speed % 3 + 1; if (UI.playing) { UI.stopPlay(); UI.startPlay(); } UI.renderTop(); };
UI.startPlay = () => {
  UI.playing = true;
  const ms = [1400, 650, 220][UI.speed - 1];
  UI.timer = setInterval(() => {
    const dec = G.inbox.length;
    E.tick();
    if (G.t - UI.lastAuto >= 13) { UI.lastAuto = G.t; E.autosave(); }
    if (G.flags.bankrupt && !G.flags.bankruptShown) { G.flags.bankruptShown = true; UI.stopPlay(); UI.gameOver(); }
    if (G.settings.pauseOnDecision !== false && G.inbox.length > dec) { UI.stopPlay(); UI.toast('Pausado: há uma decisão esperando por você.', 'decision'); }
    // durante o "play" não redesenha formulários abertos
    const active = document.activeElement; const typing = active && /INPUT|TEXTAREA|SELECT/.test(active.tagName);
    UI.renderTop(); UI.renderSide();
    if (!typing && !UI.modals.length) UI.renderMain(); else if (!typing) UI.rerender();
  }, ms);
};
UI.stopPlay = () => { UI.playing = false; clearInterval(UI.timer); UI.timer = null; UI.renderTop(); };
UI.gameOver = () => UI.modal(() => ({ title: 'Recuperação judicial', cls: 'narrow', body: `<p>${h(G.company.name)} ficou 6 meses no vermelho. Os credores pediram a recuperação judicial.</p><p class="muted">Você pode continuar jogando (com o caixa negativo e juros altos) ou recomeçar.</p>`, foot: `<button class="btn" data-a="toMenu">Menu inicial</button><button class="btn pri" data-a="closeModal">Continuar mesmo assim</button>` }));

// ---------- salvar ----------
UI.A.quickSave = async () => {
  if (!G.slot) return UI.prompt('Salvar jogo', 'Nome do jogo salvo', G.company.name, async v => { const slot = 'save_' + U.slug(v || 'jogo') + '_' + Date.now().toString(36); G.slot = slot; const ok = await E.saveGame(slot); UI.toast(ok ? 'Jogo salvo!' : 'Falha ao salvar.', ok ? 'good' : 'bad'); });
  const ok = await E.saveGame(G.slot); UI.toast(ok ? 'Jogo salvo!' : 'Falha ao salvar.', ok ? 'good' : 'bad');
};
UI.A.toMenu = () => { UI.stopPlay(); UI.closeAll(); window.G = null; UI.Start.show(); };

// ---------- eventos globais ----------
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el || !el.dataset.a) return;
  const fn = UI.A[el.dataset.a]; if (!fn) return;
  if (el.dataset.a !== 'ovClose') e.stopPropagation();
  try { fn(el.dataset, el, e); } catch (err) { console.error(err); UI.toast('Erro: ' + err.message, 'bad'); }
});
['input', 'change'].forEach(type => document.addEventListener(type, e => {
  const el = e.target.closest('[data-i]'); if (!el) return;
  const fn = UI.I[el.dataset.i]; if (!fn) return;
  if (type === 'input' && el.tagName === 'SELECT') return;
  if (type === 'change' && el.type !== 'checkbox' && el.tagName !== 'SELECT' && el.type !== 'range' && el.type !== 'radio') return;
  try { fn(el, e, type); } catch (err) { console.error(err); }
}));
document.addEventListener('keydown', e => {
  if (!G || !UI.$('#main')) return;
  const tag = document.activeElement && document.activeElement.tagName;
  if (e.key === 'Escape' && UI.modals.length) { UI.closeModal(); return; }
  if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
  if (e.code === 'Space') { e.preventDefault(); UI.advance(1); }
  if (e.key === 'p' || e.key === 'P') UI.A.play();
  if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); UI.A.quickSave(); }
  if (e.key === 'n' || e.key === 'N') UI.A.newProject();
});
window.addEventListener('error', e => { console.error(e.error || e.message); });

// ---------- decisões ----------
UI.decisionsHTML = (limit = 20) => {
  if (!G.inbox.length) return '<div class="empty">Nenhuma decisão pendente. 🎬</div>';
  return G.inbox.slice(0, limit).map(d => `<div class="decision"><div class="row between"><div class="t">${h(d.title)}</div><span class="tiny faint">expira ${E.fmtDate(d.expires)}</span></div><div class="x">${h(d.text)}</div><div class="row wrap">${d.options.map((o, i) => `<button class="btn sm ${i === 0 ? 'pri' : ''} ${o.tone === 'warn' ? 'danger' : ''}" data-a="decide" data-id="${d.id}" data-o="${i}">${h(o.label)}</button>`).join('')}${d.pid ? `<button class="btn sm ghost" data-a="openProject" data-id="${d.pid}">Ver projeto</button>` : ''}</div></div>`).join('');
};
UI.A.decide = d => { E.resolveDecision(d.id, +d.o); UI.refresh(); };
E.FX.openSequel = a => { const d = E.sequelDraft(a.pid); if (d) setTimeout(() => UI.Wizard.open(d), 50); };
