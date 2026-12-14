/* Magnata — utilidades: RNG, formatação, DOM, gráficos SVG */
'use strict';

const U = (() => {
  // ---------- RNG determinístico ----------
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(s) {
    let h = 2166136261 >>> 0;
    s = String(s);
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  // RNG global do jogo: estado salvo no save (G.rs)
  let _state = 12345;
  function seed(s) { _state = s >>> 0; }
  function rngState() { return _state >>> 0; }
  function rand() {
    _state = (_state + 0x6D2B79F5) | 0;
    let t = Math.imul(_state ^ (_state >>> 15), 1 | _state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const rr = (a, b) => a + rand() * (b - a);
  const ri = (a, b) => Math.floor(a + rand() * (b - a + 1));
  const chance = p => rand() < p;
  const pick = arr => arr[Math.floor(rand() * arr.length)];
  function normal(m = 0, s = 1) {
    let u = 0, v = 0;
    while (u === 0) u = rand();
    while (v === 0) v = rand();
    return m + s * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  const lognormal = (s) => Math.exp(normal(0, s) - s * s / 2);
  function wpick(items, wfn) {
    let tot = 0; const ws = items.map(i => { const w = Math.max(0, wfn(i)); tot += w; return w; });
    if (tot <= 0) return items[0];
    let r = rand() * tot;
    for (let i = 0; i < items.length; i++) { r -= ws[i]; if (r <= 0) return items[i]; }
    return items[items.length - 1];
  }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // ---------- matemática ----------
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  // interpola série [[x,y],...] ordenada
  function interp(series, x) {
    if (!series.length) return 0;
    if (x <= series[0][0]) return series[0][1];
    for (let i = 1; i < series.length; i++) {
      if (x <= series[i][0]) {
        const [x0, y0] = series[i - 1], [x1, y1] = series[i];
        return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
      }
    }
    const last = series[series.length - 1];
    return last[1];
  }
  const sum = (a, f = x => x) => a.reduce((s, x) => s + (f(x) || 0), 0);
  const avg = (a, f) => a.length ? sum(a, f) / a.length : 0;
  const sigmoid = x => 1 / (1 + Math.exp(-x));

  // ---------- texto / DOM ----------
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  let _uid = Date.now() % 100000;
  const uid = (p = 'x') => p + (++_uid).toString(36) + Math.floor(rand() * 1e6).toString(36);

  const nf0 = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });
  const nf1 = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  const nf2 = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2, minimumFractionDigits: 2 });
  const num = n => nf0.format(Math.round(n || 0));
  const dec1 = n => nf1.format(n || 0);
  const dec2 = n => nf2.format(n || 0);
  const pct = (n, d = 0) => (d ? nf1.format((n || 0) * 100) : nf0.format(Math.round((n || 0) * 100))) + '%';
  function compact(n) {
    const a = Math.abs(n || 0), s = n < 0 ? '−' : '';
    if (a >= 1e12) return s + nf1.format(a / 1e12) + ' tri';
    if (a >= 1e9) return s + nf1.format(a / 1e9) + ' bi';
    if (a >= 1e6) return s + nf1.format(a / 1e6) + ' mi';
    if (a >= 1e4) return s + nf0.format(a / 1e3) + ' mil';
    return s + nf0.format(a);
  }
  const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const MONTHS_FULL = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const WEEKDAYS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

  function plural(n, s, p) { return n === 1 ? s : (p || s + 's'); }
  function initials(name) { return String(name).split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase(); }
  function slug(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }

  // ---------- gráficos SVG ----------
  // series: [{name, color, data:[[x,y],...], dash?, area?}]
  function lineChart(series, o = {}) {
    const W = o.w || 640, H = o.h || 220, P = { l: o.pl ?? 56, r: 14, t: 14, b: 26 };
    const all = series.flatMap(s => s.data);
    if (!all.length) return `<div class="empty-chart">Sem dados ainda</div>`;
    let xmin = Math.min(...all.map(d => d[0])), xmax = Math.max(...all.map(d => d[0]));
    let ymin = o.ymin ?? Math.min(0, ...all.map(d => d[1])), ymax = o.ymax ?? Math.max(...all.map(d => d[1]));
    if (o.hlines) o.hlines.forEach(h => { ymax = Math.max(ymax, h.y); });
    if (ymax === ymin) ymax = ymin + 1;
    if (xmax === xmin) xmax = xmin + 1;
    ymax *= 1.06;
    const X = x => P.l + (x - xmin) / (xmax - xmin) * (W - P.l - P.r);
    const Y = y => H - P.b - (y - ymin) / (ymax - ymin) * (H - P.t - P.b);
    const fy = o.fy || compact, fx = o.fx || (x => x);
    let g = '';
    for (let i = 0; i <= 4; i++) {
      const v = ymin + (ymax - ymin) * i / 4, y = Y(v);
      g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y}" y2="${y}" class="grid"/><text x="${P.l - 8}" y="${y + 4}" class="ax" text-anchor="end">${esc(fy(v))}</text>`;
    }
    const nx = Math.min(o.xticks || 6, Math.round(xmax - xmin) + 1);
    for (let i = 0; i < nx; i++) {
      const v = xmin + (xmax - xmin) * i / Math.max(1, nx - 1);
      g += `<text x="${X(v)}" y="${H - 6}" class="ax" text-anchor="middle">${esc(fx(v))}</text>`;
    }
    (o.hlines || []).forEach(h => {
      g += `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(h.y)}" y2="${Y(h.y)}" stroke="${h.color || '#F85149'}" stroke-dasharray="5 4" stroke-width="1.5"/><text x="${W - P.r - 4}" y="${Y(h.y) - 5}" class="ax" fill="${h.color || '#F85149'}" text-anchor="end">${esc(h.label || '')}</text>`;
    });
    let paths = '';
    series.forEach((s, si) => {
      if (!s.data.length) return;
      const d = s.data.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' ');
      if (s.area) {
        const gid = 'ga' + hashStr(s.name + si + W) % 99999;
        paths += `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.color}" stop-opacity=".35"/><stop offset="1" stop-color="${s.color}" stop-opacity="0"/></linearGradient></defs>`;
        paths += `<path d="${d} L${X(s.data[s.data.length - 1][0])} ${Y(ymin)} L${X(s.data[0][0])} ${Y(ymin)} Z" fill="url(#${gid})"/>`;
      }
      paths += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="${s.width || 2.2}" ${s.dash ? 'stroke-dasharray="6 5"' : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
      if (o.dots) s.data.forEach(p => { paths += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="2.6" fill="${s.color}"/>`; });
    });
    const legend = o.legend === false ? '' : `<div class="legend">${series.map(s => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('')}</div>`;
    return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">${g}${paths}</svg>${legend}</div>`;
  }
  // bars: [{label, value, color?, value2?}] (+ cumulative line opcional)
  function barChart(bars, o = {}) {
    const W = o.w || 640, H = o.h || 220, P = { l: o.pl ?? 56, r: 14, t: 14, b: 30 };
    if (!bars.length) return `<div class="empty-chart">Sem dados ainda</div>`;
    let ymax = Math.max(...bars.map(b => b.value), 1);
    let cum = 0, cmax = 0; const cumv = bars.map(b => (cum += b.value));
    if (o.cumulative) cmax = Math.max(cum, o.breakeven || 0) * 1.08;
    ymax *= 1.1;
    const bw = (W - P.l - P.r) / bars.length;
    const Y = v => H - P.b - v / ymax * (H - P.t - P.b);
    const Yc = v => H - P.b - v / cmax * (H - P.t - P.b);
    const fy = o.fy || compact;
    let g = '';
    for (let i = 0; i <= 4; i++) { const v = ymax * i / 4; g += `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}" class="grid"/><text x="${P.l - 8}" y="${Y(v) + 4}" class="ax" text-anchor="end">${esc(fy(v))}</text>`; }
    bars.forEach((b, i) => {
      const x = P.l + i * bw + bw * 0.14, w = bw * 0.72, y = Y(b.value);
      g += `<rect x="${x}" y="${y}" width="${w}" height="${Math.max(0, H - P.b - y)}" rx="${Math.min(4, w / 3)}" fill="${b.color || 'var(--accent)'}" opacity="${b.dim ? .45 : .92}"><title>${esc(b.label)}: ${esc(fy(b.value))}</title></rect>`;
      if (bars.length <= 24 || i % Math.ceil(bars.length / 16) === 0) g += `<text x="${x + w / 2}" y="${H - 10}" class="ax" text-anchor="middle">${esc(b.label)}</text>`;
    });
    if (o.cumulative) {
      const d = cumv.map((v, i) => (i ? 'L' : 'M') + (P.l + i * bw + bw / 2).toFixed(1) + ' ' + Yc(v).toFixed(1)).join(' ');
      g += `<path d="${d}" fill="none" stroke="#22E1FF" stroke-width="2.2"/>`;
      if (o.breakeven) g += `<line x1="${P.l}" x2="${W - P.r}" y1="${Yc(o.breakeven)}" y2="${Yc(o.breakeven)}" stroke="#F85149" stroke-dasharray="5 4"/><text x="${W - P.r - 4}" y="${Yc(o.breakeven) - 5}" class="ax" fill="#F85149" text-anchor="end">ponto de equilíbrio</text>`;
    }
    return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">${g}</svg>${o.cumulative ? `<div class="legend"><span><i style="background:var(--accent)"></i>${esc(o.barLabel || 'Valor')}</span><span><i style="background:#22E1FF"></i>Acumulado</span></div>` : ''}</div>`;
  }
  function sparkline(vals, color = 'var(--accent)', w = 110, h = 30) {
    if (!vals || vals.length < 2) return `<svg width="${w}" height="${h}"></svg>`;
    const mx = Math.max(...vals), mn = Math.min(...vals), r = mx - mn || 1;
    const d = vals.map((v, i) => (i ? 'L' : 'M') + (i / (vals.length - 1) * (w - 2) + 1).toFixed(1) + ' ' + (h - 2 - (v - mn) / r * (h - 4)).toFixed(1)).join(' ');
    return `<svg width="${w}" height="${h}" class="spark"><path d="${d}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  }
  function donut(parts, size = 120) {
    const tot = sum(parts, p => p.value) || 1; let a0 = -Math.PI / 2; let s = '';
    const R = size / 2 - 6, r = R * 0.62, c = size / 2;
    parts.forEach(p => {
      const a1 = a0 + p.value / tot * Math.PI * 2;
      const large = a1 - a0 > Math.PI ? 1 : 0;
      if (p.value / tot > 0.999) { s += `<circle cx="${c}" cy="${c}" r="${(R + r) / 2}" stroke="${p.color}" stroke-width="${R - r}" fill="none"/>`; }
      else if (p.value > 0) s += `<path d="M${c + R * Math.cos(a0)} ${c + R * Math.sin(a0)} A${R} ${R} 0 ${large} 1 ${c + R * Math.cos(a1)} ${c + R * Math.sin(a1)} L${c + r * Math.cos(a1)} ${c + r * Math.sin(a1)} A${r} ${r} 0 ${large} 0 ${c + r * Math.cos(a0)} ${c + r * Math.sin(a0)} Z" fill="${p.color}"><title>${esc(p.label)}</title></path>`;
      a0 = a1;
    });
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${s}</svg>`;
  }
  // waterfall: [{label, value, total?}]
  function waterfall(steps, o = {}) {
    const W = o.w || 640, H = o.h || 230, P = { l: 60, r: 10, t: 14, b: 44 };
    let run = 0; const bars = steps.map(s => {
      if (s.total) { const b = { ...s, from: 0, to: run }; return b; }
      const b = { ...s, from: run, to: run + s.value }; run += s.value; return b;
    });
    const vals = bars.flatMap(b => [b.from, b.to]);
    let ymax = Math.max(...vals, 1), ymin = Math.min(...vals, 0);
    const Y = v => H - P.b - (v - ymin) / (ymax - ymin) * (H - P.t - P.b);
    const bw = (W - P.l - P.r) / bars.length;
    let g = `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(0)}" y2="${Y(0)}" class="grid"/>`;
    bars.forEach((b, i) => {
      const x = P.l + i * bw + bw * .12, w = bw * .76;
      const y1 = Y(Math.max(b.from, b.to)), y2 = Y(Math.min(b.from, b.to));
      const col = b.total ? 'var(--accent)' : (b.value >= 0 ? '#3FB950' : '#F85149');
      g += `<rect x="${x}" y="${y1}" width="${w}" height="${Math.max(1, y2 - y1)}" rx="3" fill="${col}"><title>${esc(b.label)}</title></rect>`;
      g += `<text x="${x + w / 2}" y="${y1 - 4}" class="ax" text-anchor="middle">${esc((o.fy || compact)(b.total ? b.to : b.value))}</text>`;
      const lbl = b.label.length > 14 ? b.label.slice(0, 13) + '…' : b.label;
      g += `<text x="${x + w / 2}" y="${H - 26}" class="ax" text-anchor="middle">${esc(lbl)}</text>`;
    });
    return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">${g}</svg></div>`;
  }

  return {
    mulberry32, hashStr, seed, rngState, rand, rr, ri, chance, pick, normal, lognormal, wpick, shuffle,
    clamp, lerp, interp, sum, avg, sigmoid,
    esc, $, $$, uid, num, dec1, dec2, pct, compact, MONTHS, MONTHS_FULL, WEEKDAYS, plural, initials, slug, debounce,
    lineChart, barChart, sparkline, donut, waterfall
  };
})();
