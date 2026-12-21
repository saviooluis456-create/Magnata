{
const K = KIT, $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let DL = null;
(async () => { try { DL = await window.claude?.use?.('downloads'); } catch (e) { DL = null; } })();

const ORDER = ['frame', 'grid', 'tema', 'pano', 'lt', 'reels', 'feed', 'ready', 'text', 'el', 'logo', 'hl', 'vin'];
const LABEL = Object.assign({}, K.CAT_LABEL, { vin: 'Vinheta animada' });
const VIN = [
  { file: 'vinheta/vinheta_story_9x16_1080p.mp4', name: 'Vinheta story 9:16', out: 'Vinheta_Natal_Creche_Gilmar_Ribeiro_story_9x16.mp4' },
  { file: 'vinheta/vinheta_feed_4x5_1080p.mp4', name: 'Vinheta feed/reels 4:5', out: 'Vinheta_Natal_Creche_Gilmar_Ribeiro_feed_4x5.mp4' },
];
const S = { cat: 'frame', t: null, vals: {}, slots: [], queue: null, ov: null, ovKey: '', ps: 0.6, raf: 0 };

// ───────── util de SVG/raster ─────────
function svgFor(t, vals, s, under, vb) { // vb = {x, w}: recorte de uma faixa (páginas de carrossel)
  const x = vb ? vb.x : 0, w = vb ? vb.w : t.w;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w * s)}" height="${Math.round(t.h * s)}" viewBox="${x} 0 ${w} ${t.h}">${under || ''}${t.svg(vals)}</svg>`;
}
function raster(svg) {
  return new Promise((ok, no) => {
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const im = new Image(); im.onload = () => { ok(im); setTimeout(() => URL.revokeObjectURL(url), 1000); }; im.onerror = no; im.src = url;
  });
}
const defaults = (t) => Object.fromEntries((t.fields || []).map((f) => [f.k, f.def || '']));
const slotsOf = (t) => t.slots.length ? t.slots : (t.cat === 'lt' ? [{ x: 0, y: 0, w: t.w, h: t.h, opt: true }] : []);

// ───────── galeria ─────────
function tabs() {
  $('tabs').innerHTML = ORDER.map((c) => `<button data-c="${c}" aria-pressed="${c === S.cat}">${esc(LABEL[c])}</button>`).join('');
}
$('tabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; S.cat = b.dataset.c; tabs(); closeEd(); gallery(); });

const io = new IntersectionObserver((es) => es.forEach((en) => {
  if (!en.isIntersecting) return; io.unobserve(en.target);
  const t = K.TEMPLATES.find((x) => x.id === en.target.dataset.id); if (!t) return;
  const ph = t.slots.map((s) => s.shape === 'circle' ? `<circle cx="${s.x + s.w / 2}" cy="${s.y + s.h / 2}" r="${s.w / 2}" fill="#d9cfe3"/>` : `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" fill="#d9cfe3" transform="rotate(${s.rot || 0} ${s.x + s.w / 2} ${s.y + s.h / 2})"/>`).join('');
  const vb = t.slices > 3 ? { x: 0, w: 2 * t.w / t.slices } : null; const sc = 320 / Math.max(vb ? vb.w : t.w, t.h);
  const url = URL.createObjectURL(new Blob([svgFor(t, defaults(t), sc, ph, vb)], { type: 'image/svg+xml' }));
  en.target.innerHTML = `<img alt="" src="${url}">`;
}), { rootMargin: '300px' });

function gallery() {
  const g = $('grid');
  if (S.cat === 'vin') {
    g.className = 'vin';
    g.innerHTML = VIN.map((v, i) => `<div class="box"><video src="${v.file}" controls playsinline loop muted preload="metadata"></video><p><b>${esc(v.name)}</b></p><button class="btn p" data-v="${i}">Baixar MP4</button></div>`).join('');
    return;
  }
  g.className = 'grid';
  const list = K.TEMPLATES.filter((t) => t.cat === S.cat);
  g.innerHTML = list.map((t) => {
    const n = slotsOf(t).filter((s) => !s.opt).length;
    const info = t.slices > 3 ? `${t.slices} páginas · ${n} fotos` : n ? `${n} foto${n > 1 ? 's' : ''} ou vídeo${n > 1 ? 's' : ''}` : (t.cat === 'lt' ? 'Sem fundo · pode pôr vídeo atrás' : 'Arte sem fundo');
    return `<button class="tpl" data-t="${t.id}"><span class="th" data-id="${t.id}" style="aspect-ratio:${t.slices > 3 ? `${2 * t.w / t.slices}/${t.h}` : `${t.w}/${t.h > t.w * 1.4 ? t.h : Math.max(t.h, t.w * 0.75)}`}"></span><b>${esc(t.name.replace(/^.*?· /, ''))}</b><small>${info}</small></button>`;
  }).join('');
  g.querySelectorAll('.th').forEach((el) => io.observe(el));
}
$('grid').addEventListener('click', async (e) => {
  const v = e.target.closest('[data-v]');
  if (v) { const it = VIN[+v.dataset.v]; status('Preparando vídeo…'); const b = await (await fetch(it.file)).blob(); save(it.out, b); return; }
  const b = e.target.closest('.tpl'); if (b) openEd(K.TEMPLATES.find((t) => t.id === b.dataset.t));
});

// ───────── editor ─────────
function openEd(t) {
  S.t = t; S.vals = defaults(t); S.queue = null; S.ov = null; S.ovKey = '';
  S.slots.forEach(freeSlot);
  S.slots = slotsOf(t).map(() => null);
  $('gal').style.display = 'none'; $('ed').classList.add('on'); $('tt').textContent = t.name;
  $('out').innerHTML = ''; status(''); prog(0);
  const n = S.slots.length;
  $('bh').textContent = n === 1 ? 'Dica: envie vários arquivos de uma vez para montar um por um automaticamente (ex.: o mesmo lower third em vários vídeos).' : n ? `Envie até ${n} arquivos: eles entram nos espaços em ordem.` : 'Este design não leva foto: edite o texto e baixe o PNG sem fundo.';
  $('multi').parentElement.style.display = n ? '' : 'none';
  $('ov').style.display = t.slots.length || t.cat === 'lt' ? '' : 'none';
  fields(); slotUI(); size(); draw(); scrollTo({ top: 0, behavior: 'smooth' });
  window.claude?.hot?.snapshot?.(() => ({ tid: S.t?.id, vals: S.vals, cat: S.cat }));
}
function closeEd() { cancelAnimationFrame(S.raf); $('ed').classList.remove('on'); $('gal').style.display = ''; S.t = null; }
$('bk').onclick = () => { closeEd(); gallery(); };

function fields() {
  const t = S.t; const fs = t.fields || [];
  $('fbox').style.display = fs.length ? '' : 'none';
  $('fields').innerHTML = fs.map((f) => {
    const long = /quote|body/.test(f.k);
    return `<label class="f" for="f_${f.k}">${esc(f.label)}</label>` + (long ? `<textarea id="f_${f.k}" data-k="${f.k}">${esc(S.vals[f.k])}</textarea>` : `<input type="text" id="f_${f.k}" data-k="${f.k}" value="${esc(S.vals[f.k])}">`);
  }).join('') + (t.cat === 'lt' && t.fields.some((f) => f.k === 'role') ? '<div class="row" style="flex-wrap:wrap;gap:6px;margin:8px 0">' + (K.LT_PRESETS || []).map((p, i) => `<button class="btn" data-pre="${i}">${esc(p.label)}</button>`).join('') + '</div>' : '') + (t.cat === 'lt' ? '<p class="hint">Deixe o nome vazio para digitar depois no próprio Instagram, ou preencha para já sair escrito no vídeo.</p>' : '');
}
$('fields').addEventListener('click', (e) => { const i = e.target.dataset.pre; if (i == null) return; const p = K.LT_PRESETS[+i]; S.vals.role = p.role; if ('name' in S.vals) S.vals.name = p.name; fields(); S.ovKey = ''; draw(); });
let ft = 0;
$('fields').addEventListener('input', (e) => { const k = e.target.dataset.k; if (!k) return; S.vals[k] = e.target.value; clearTimeout(ft); ft = setTimeout(() => { S.ovKey = ''; draw(); }, 120); });

function slotUI() {
  const ss = slotsOf(S.t);
  $('slots').innerHTML = ss.map((sl, i) => {
    const m = S.slots[i];
    const pv = m ? (m.type === 'video' ? `<video src="${m.url}" muted playsinline></video>` : `<img alt="" src="${m.url}">`) : '+';
    return `<div class="slot"><div class="pv">${pv}</div><div><b>${sl.opt ? 'Fundo (opcional)' : 'Espaço ' + (i + 1)}</b>${m ? `<input type="range" min="1" max="3" step="0.01" value="${m.zoom}" data-z="${i}" aria-label="Zoom do espaço ${i + 1}">` : `<div class="hint" style="margin:0">${sl.opt ? 'Coloque um vídeo/foto atrás do lower third' : 'Foto ou vídeo'}</div>`}</div>
      <div class="row"><label class="btn" for="sf${i}">${m ? 'Trocar' : 'Escolher'}</label><input id="sf${i}" data-i="${i}" type="file" accept="image/*,video/*" hidden>${m ? `<button class="btn" data-x="${i}" aria-label="Remover">✕</button>` : ''}</div></div>`;
  }).join('') || '<p class="hint">Nada para enviar aqui.</p>';
  if (S.queue && S.queue.length > 1) $('slots').insertAdjacentHTML('beforeend', `<p class="hint"><b>${S.queue.length} arquivos na fila:</b> serão montados um por um ao baixar.</p>`);
}
$('slots').addEventListener('change', async (e) => {
  const i = e.target.dataset.i; if (i == null || !e.target.files[0]) return; S.queue = null; await setSlot(+i, e.target.files[0]); slotUI(); draw();
});
$('slots').addEventListener('input', (e) => { const z = e.target.dataset.z; if (z == null) return; S.slots[+z].zoom = +e.target.value; clampSlot(+z); draw(); });
$('slots').addEventListener('click', (e) => { const x = e.target.closest('[data-x]'); if (!x) return; freeSlot(S.slots[+x.dataset.x]); S.slots[+x.dataset.x] = null; slotUI(); draw(); });
$('multi').addEventListener('change', async (e) => {
  const files = [...e.target.files]; e.target.value = ''; if (!files.length) return;
  const n = S.slots.length;
  if (n === 1 && files.length > 1) { S.queue = files; await setSlot(0, files[0]); }
  else { S.queue = null; for (let i = 0; i < Math.min(n, files.length); i++) await setSlot(i, files[i]); }
  slotUI(); draw();
});
$('clr').onclick = () => { S.slots.forEach(freeSlot); S.slots = S.slots.map(() => null); S.queue = null; slotUI(); draw(); };

function freeSlot(m) { if (!m) return; try { m.el.pause?.(); } catch (e) {} URL.revokeObjectURL(m.url); }
function loadMedia(file) {
  return new Promise((ok, no) => {
    const url = URL.createObjectURL(file); const isV = file.type.startsWith('video');
    if (isV) { const v = document.createElement('video'); v.src = url; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.onloadeddata = () => ok({ url, type: 'video', el: v, file }); v.onerror = no; v.load(); }
    else { const im = new Image(); im.onload = () => ok({ url, type: 'image', el: im, file }); im.onerror = no; im.src = url; }
  });
}
async function setSlot(i, file) {
  try { const m = await loadMedia(file); m.zoom = 1; m.ox = 0; m.oy = 0; freeSlot(S.slots[i]); S.slots[i] = m; if (m.type === 'video') m.el.play().catch(() => {}); }
  catch (e) { status('Não consegui abrir “' + file.name + '”. Tente outro formato (JPG, PNG, MP4, MOV).'); }
}
function dims(m) { return m.type === 'video' ? [m.el.videoWidth, m.el.videoHeight] : [m.el.naturalWidth, m.el.naturalHeight]; }
function clampSlot(i) {
  const m = S.slots[i]; const sl = slotsOf(S.t)[i]; if (!m) return; const [iw, ih] = dims(m); if (!iw) return;
  const k = Math.max(sl.w / iw, sl.h / ih) * m.zoom; const mx = Math.max(0, (iw * k - sl.w) / 2 / sl.w), my = Math.max(0, (ih * k - sl.h) / 2 / sl.h);
  m.ox = Math.max(-mx, Math.min(mx, m.ox)); m.oy = Math.max(-my, Math.min(my, m.oy));
}

// ───────── desenho ─────────
function shape(ctx, sl, s) {
  const w = sl.w * s + 4, h = sl.h * s + 4; ctx.beginPath();
  if (sl.shape === 'circle') ctx.arc(0, 0, w / 2, 0, Math.PI * 2);
  else if (sl.shape === 'arch') { ctx.moveTo(-w / 2, h / 2); ctx.lineTo(-w / 2, -h / 2 + w / 2); ctx.arc(0, -h / 2 + w / 2, w / 2, Math.PI, 0); ctx.lineTo(w / 2, h / 2); ctx.closePath(); }
  else if (ctx.roundRect) ctx.roundRect(-w / 2, -h / 2, w, h, (sl.r || 0) * s); else ctx.rect(-w / 2, -h / 2, w, h);
}
function drawSlots(ctx, s, media, placeholder) {
  slotsOf(S.t).forEach((sl, i) => {
    const m = media[i]; ctx.save(); ctx.translate((sl.x + sl.w / 2) * s, (sl.y + sl.h / 2) * s); if (sl.rot) ctx.rotate(sl.rot * Math.PI / 180);
    shape(ctx, sl, s); ctx.clip();
    if (m) {
      const [iw, ih] = dims(m); if (iw) {
        const w = sl.w * s, h = sl.h * s; const k = Math.max(w / iw, h / ih) * m.zoom; const dw = iw * k, dh = ih * k;
        ctx.drawImage(m.el, -dw / 2 + m.ox * w, -dh / 2 + m.oy * h, dw, dh);
      }
    } else if (placeholder && !sl.opt) {
      ctx.fillStyle = '#d9cfe3'; ctx.fillRect(-sl.w * s / 2 - 4, -sl.h * s / 2 - 4, sl.w * s + 8, sl.h * s + 8);
      ctx.fillStyle = '#8f80a3'; ctx.font = `600 ${Math.round(Math.min(sl.w, sl.h) * s * 0.18)}px Fredoka, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('+ ' + (i + 1), 0, 0);
    }
    ctx.restore();
  });
}
function size() { const t = S.t; S.ps = t.slices > 3 ? 520 / t.h : Math.min(1, 720 / Math.max(t.w, t.h * 0.75)); document.querySelector('.stage').classList.toggle('pano', t.slices > 3); $('cvh').textContent = t.slices > 3 ? `Deslize para ver as ${t.slices} páginas · arraste a foto para enquadrar` : 'Arraste a foto para enquadrar · use o controle de zoom ao lado'; const c = $('cv'); c.width = Math.round(t.w * S.ps); c.height = Math.round(t.h * S.ps); }
async function overlay(s) { return raster(svgFor(S.t, S.vals, s)); }
async function draw() {
  if (!S.t) return; cancelAnimationFrame(S.raf);
  const key = S.t.id + JSON.stringify(S.vals);
  if (S.ovKey !== key) { S.ovKey = key; const ov = await overlay(S.ps); if (S.ovKey === key) S.ov = ov; }
  const c = $('cv'), ctx = c.getContext('2d');
  const frame = () => {
    ctx.clearRect(0, 0, c.width, c.height); drawSlots(ctx, S.ps, S.slots, true); if (S.ov) ctx.drawImage(S.ov, 0, 0, c.width, c.height);
    if (S.slots.some((m) => m && m.type === 'video')) S.raf = requestAnimationFrame(frame);
  };
  frame();
}
// arrastar para enquadrar
let drag = null;
$('cv').addEventListener('pointerdown', (e) => {
  if (!S.t) return; const r = e.target.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width * S.t.w, y = (e.clientY - r.top) / r.height * S.t.h;
  const ss = slotsOf(S.t); for (let i = ss.length - 1; i >= 0; i--) { const sl = ss[i]; if (S.slots[i] && x >= sl.x && x <= sl.x + sl.w && y >= sl.y && y <= sl.y + sl.h) { drag = { i, x: e.clientX, y: e.clientY, r }; e.target.setPointerCapture(e.pointerId); break; } }
});
$('cv').addEventListener('pointermove', (e) => {
  if (!drag) return; const sl = slotsOf(S.t)[drag.i], m = S.slots[drag.i];
  m.ox += (e.clientX - drag.x) / drag.r.width * S.t.w / sl.w; m.oy += (e.clientY - drag.y) / drag.r.height * S.t.h / sl.h; drag.x = e.clientX; drag.y = e.clientY; clampSlot(drag.i); draw();
});
addEventListener('pointerup', () => { drag = null; });
$('cv').addEventListener('wheel', (e) => {
  if (!S.t) return; const r = e.target.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width * S.t.w, y = (e.clientY - r.top) / r.height * S.t.h;
  const i = slotsOf(S.t).findIndex((sl, j) => S.slots[j] && x >= sl.x && x <= sl.x + sl.w && y >= sl.y && y <= sl.y + sl.h); if (i < 0) return;
  e.preventDefault(); const m = S.slots[i]; m.zoom = Math.max(1, Math.min(3, m.zoom * (e.deltaY < 0 ? 1.05 : 0.95))); clampSlot(i); slotUI(); draw();
}, { passive: false });

// ───────── exportar ─────────
function status(t) { $('st').textContent = t; }
function prog(p) { $('pg').style.width = Math.round(p * 100) + '%'; }
const base = () => 'Natal_Creche_Gilmar_Ribeiro_' + S.t.id;
function trimCanvas(c) {
  const ctx = c.getContext('2d'); const d = ctx.getImageData(0, 0, c.width, c.height).data; let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
  for (let y = 0; y < c.height; y += 2) for (let x = 0; x < c.width; x += 2) if (d[(y * c.width + x) * 4 + 3] > 4) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) return c; const p = 24; x0 = Math.max(0, x0 - p); y0 = Math.max(0, y0 - p); x1 = Math.min(c.width, x1 + p); y1 = Math.min(c.height, y1 + p);
  const o = document.createElement('canvas'); o.width = x1 - x0; o.height = y1 - y0; o.getContext('2d').drawImage(c, -x0, -y0); return o;
}
const toBlob = (c, type, q) => new Promise((ok) => c.toBlob(ok, type || 'image/png', q));

async function save(name, blob) {
  addResult(name, blob);
  if (!DL) { status('Pronto! Toque e segure a imagem/vídeo abaixo para salvar no celular.'); return; }
  try { await DL.save({ filename: name, data: blob }); status('Salvo: ' + name); }
  catch (e) { status(e && e.code === 'declined' ? 'Download cancelado. O arquivo continua logo abaixo.' : 'Não deu para baixar direto aqui (' + (e && e.code || 'erro') + '). Toque e segure o arquivo abaixo para salvar.'); }
}
function addResult(name, blob) {
  const url = URL.createObjectURL(blob); const isV = blob.type.startsWith('video');
  const d = document.createElement('div'); d.className = 'res';
  d.innerHTML = (isV ? `<video src="${url}" controls playsinline muted></video>` : `<img alt="" src="${url}">`) + `<div><b></b><div class="hint"></div><button class="btn" style="margin-top:6px">Baixar de novo</button></div>`;
  d.querySelector('b').textContent = name; d.querySelector('.hint').textContent = (blob.size / 1048576).toFixed(1) + ' MB';
  d.querySelector('button').onclick = () => save(name, blob).then(() => d.remove());
  $('out').prepend(d);
}

async function exportImage(media, tag) {
  const t = S.t, s = +$('q').value;
  if (t.slices) { // cada página é montada separada: qualidade máxima sem estourar a memória do celular
    const sw = t.w / t.slices;
    for (let i = 0; i < t.slices; i++) {
      status(`Montando página ${i + 1} de ${t.slices}…`); prog(i / t.slices);
      const o = document.createElement('canvas'); o.width = Math.round(sw * s); o.height = Math.round(t.h * s); const x = o.getContext('2d'); x.imageSmoothingQuality = 'high';
      x.translate(-i * sw * s, 0); drawSlots(x, s, media, false); x.setTransform(1, 0, 0, 1, 0, 0);
      x.drawImage(await raster(svgFor(t, S.vals, s, '', { x: i * sw, w: sw })), 0, 0, o.width, o.height);
      await save(`${base()}${tag}_pagina${String(i + 1).padStart(2, '0')}.png`, await toBlob(o));
    }
    prog(1); return;
  }
  const c = document.createElement('canvas'); c.width = Math.round(t.w * s); c.height = Math.round(t.h * s);
  const ctx = c.getContext('2d'); ctx.imageSmoothingQuality = 'high'; drawSlots(ctx, s, media, false); ctx.drawImage(await overlay(s), 0, 0, c.width, c.height);
  const empty = !media.some(Boolean);
  const out = (t.trim && empty) ? trimCanvas(c) : c;
  await save(`${base()}${tag}${empty && !t.slots.length ? '_sem_fundo' : ''}.png`, await toBlob(out));
}

function pickMime() {
  const c = ['video/mp4;codecs=avc1.640033,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  return c.find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m)) || '';
}
async function exportVideo(media, tag) {
  const t = S.t, s = +$('qv').value; const mime = pickMime(); if (!mime) { status('Este navegador não grava vídeo. Use o Chrome ou Safari atualizado.'); return; }
  const W = Math.round(t.w * s) & ~1, H = Math.round(t.h * s) & ~1; const c = document.createElement('canvas'); c.width = W; c.height = H; const ctx = c.getContext('2d');
  const ov = await overlay(s);
  // cópias limpas dos vídeos
  const ms = await Promise.all(media.map(async (m) => {
    if (!m || m.type !== 'video') return m;
    const v = document.createElement('video'); v.src = m.url; v.playsInline = true; v.preload = 'auto'; v.muted = false; v.volume = 1;
    await new Promise((ok) => { v.onloadeddata = ok; v.load(); }); return Object.assign({}, m, { el: v });
  }));
  const vids = ms.filter((m) => m && m.type === 'video'); const main = vids.reduce((a, b) => (b.el.duration > a.el.duration ? b : a));
  vids.forEach((m) => { if (m !== main) m.el.loop = true; });
  const stream = c.captureStream(30);
  let ac = null;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)(); await ac.resume(); const dest = ac.createMediaStreamDestination();
    vids.forEach((m) => { const src = ac.createMediaElementSource(m.el); const g = ac.createGain(); g.gain.value = m === main ? 1 : 0; src.connect(g).connect(dest); });
    dest.stream.getAudioTracks().forEach((tr) => stream.addTrack(tr));
  } catch (e) { /* sem áudio */ }
  const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: s > 1 ? 45e6 : 18e6, audioBitsPerSecond: 256000 });
  const chunks = []; rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const done = new Promise((ok) => { rec.onstop = ok; });
  const frame = () => { ctx.clearRect(0, 0, W, H); if (t.cat === 'lt' && !ms[0]) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); } drawSlots(ctx, s, ms, false); ctx.drawImage(ov, 0, 0, W, H); };
  frame(); rec.start(250);
  await Promise.all(vids.map((m) => m.el.play().catch(() => {})));
  await new Promise((ok) => {
    const step = () => { frame(); const p = main.el.currentTime / (main.el.duration || 1); prog(p); status('Gravando o vídeo em tempo real… ' + Math.round(p * 100) + '% (mantenha esta tela aberta)'); if (main.el.ended || p >= 0.999) ok(); else requestAnimationFrame(step); };
    main.el.onended = ok; step();
  });
  frame(); rec.stop(); await done; vids.forEach((m) => m.el.pause()); if (ac) ac.close();
  const ext = mime.includes('mp4') ? 'mp4' : 'webm';
  await save(`${base()}${tag}.${ext}`, new Blob(chunks, { type: mime.split(';')[0] }));
}

async function run(media, tag) {
  if (!S.t.slices && media.some((m) => m && m.type === 'video')) await exportVideo(media, tag); else await exportImage(media, tag);
}
$('go').onclick = async () => {
  const b = $('go'); b.disabled = true; prog(0);
  try {
    if (S.queue && S.queue.length > 1) {
      const z = S.slots[0] ? { zoom: S.slots[0].zoom, ox: S.slots[0].ox, oy: S.slots[0].oy } : { zoom: 1, ox: 0, oy: 0 };
      for (let i = 0; i < S.queue.length; i++) {
        status(`Montando ${i + 1} de ${S.queue.length}…`); const m = await loadMedia(S.queue[i]); Object.assign(m, z);
        await run([m], '_' + String(i + 1).padStart(2, '0')); freeSlot(m);
      }
      status(`Pronto! ${S.queue.length} arquivos montados.`);
    } else {
      const need = slotsOf(S.t).filter((s) => !s.opt).length, got = S.slots.filter(Boolean).length;
      if (need && got < need && !confirmBox(`Faltam ${need - got} foto(s). Os espaços vazios vão sair transparentes.`)) { b.disabled = false; return; }
      status('Montando…'); await run(S.slots, '');
    }
    prog(1);
  } catch (e) { status('Algo deu errado: ' + (e && e.message || e)); }
  b.disabled = false;
};
function confirmBox(msg) { status(msg + ' Toque em “Montar e baixar” de novo para continuar assim.'); if (S._warned === S.t.id) return true; S._warned = S.t.id; return false; }
$('ov').onclick = async () => { const s = +$('q').value; const t = S.t; const c = document.createElement('canvas'); c.width = Math.round(t.w * s); c.height = Math.round(t.h * s); c.getContext('2d').drawImage(await overlay(s), 0, 0, c.width, c.height); await save(base() + '_sem_fundo.png', await toBlob(t.cat === 'lt' ? trimCanvas(c) : c)); };

// ───────── início ─────────
(async () => {
  try { await K.loadFonts('fonts/'); } catch (e) { $('load').textContent = 'Não consegui carregar as fontes: ' + e.message; return; }
  $('load').remove(); tabs();
  const boot = (d) => { if (d && d.cat) S.cat = d.cat; tabs(); gallery(); const t = d && d.tid && K.TEMPLATES.find((x) => x.id === d.tid); if (t) { openEd(t); Object.assign(S.vals, d.vals || {}); fields(); S.ovKey = ''; draw(); } };
  window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? {});
})();
}
