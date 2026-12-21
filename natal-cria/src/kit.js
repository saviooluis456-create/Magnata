/* Kit Natal CRIA · Creche Gilmar Ribeiro
   Biblioteca vetorial única: gera o SVG de todos os designs.
   Usada pelo gerador do pacote (Playwright) e pela plataforma (navegador).
   Texto é convertido em contorno (opentype.js) → resultado idêntico em qualquer aparelho. */
(function (G) {
  'use strict';
  const KIT = {};
  G.KIT = KIT;

  // ───────────────────────── Paleta ─────────────────────────
  const P = {
    red: '#E63B2E', blue: '#2389D3', orange: '#F59E1F', green: '#5DB83A',   // creche
    purple: '#8E3FBF', pink: '#E8336F', yellow: '#FFC629', teal: '#1FC0C8', // CRIA stickers
    xred: '#C8102E', xredD: '#8E0A1F', pine: '#1E7A3C', pineD: '#0F5A2A',   // Natal
    gold: '#F2B33D', goldD: '#C98A12', cream: '#FFF8EE', white: '#FFFFFF',
    ink: '#2B2340', night: '#173E86', nightD: '#0E2A5E', brown: '#8A5A3B',
  };
  KIT.P = P;
  const BRAND = [P.red, P.blue, P.orange, P.green];
  const FUN = [P.red, P.blue, P.orange, P.green, P.purple, P.pink, P.yellow, P.teal];

  function shade(hex, f) { // f<0 escurece, f>0 clareia
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = f < 0 ? 0 : 255, p = Math.abs(f);
    r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  KIT.shade = shade;
  function lum(hex) { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0); }
  function contrast(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  KIT.contrast = contrast;

  let _id = 0;
  const uid = (p) => (p || 'k') + (++_id).toString(36);
  const f1 = (n) => (Math.round(n * 10) / 10).toString();

  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  KIT.rng = rng;

  // ───────────────────────── Tipografia (texto → contorno) ─────────────────────────
  KIT.FONTS = {}; // preenchido por KIT.loadFonts
  const FONT_FILES = {
    f500: 'fredoka-latin-500-normal.woff', f600: 'fredoka-latin-600-normal.woff', f700: 'fredoka-latin-700-normal.woff',
    memo: 'mouse-memoirs-latin-400-normal.woff', script: 'pacifico-latin-400-normal.woff', round: 'sniglet-latin-800-normal.woff',
  };
  KIT.FONT_FILES = FONT_FILES;
  KIT.loadFonts = async function (base) {
    const ot = G.opentype;
    for (const k in FONT_FILES) {
      const buf = await (await fetch(base + FONT_FILES[k])).arrayBuffer();
      KIT.FONTS[k] = ot.parse(buf);
    }
  };
  KIT.loadFontsFromBuffers = function (bufs) { for (const k in bufs) KIT.FONTS[k] = G.opentype.parse(bufs[k]); };

  function fnt(k) { const f = KIT.FONTS[k]; if (!f) throw new Error('fonte não carregada: ' + k); return f; }
  function measure(str, font, size, ls) {
    const f = fnt(font); let w = 0; const glyphs = f.stringToGlyphs(str);
    for (let i = 0; i < glyphs.length; i++) {
      w += glyphs[i].advanceWidth * size / f.unitsPerEm;
      if (i < glyphs.length - 1) w += f.getKerningValue(glyphs[i], glyphs[i + 1]) * size / f.unitsPerEm + (ls || 0);
    }
    return w;
  }
  KIT.measure = measure;
  function capH(font, size) { const f = fnt(font); const c = (f.tables.os2 && f.tables.os2.sCapHeight) || f.unitsPerEm * 0.7; return c * size / f.unitsPerEm; }
  KIT.capH = capH;

  /** Texto em contorno. o: {x,y(baseline)|cy(centro da caixa alta),size,font,fill,anchor,ls,colors,maxW,stroke,sw,upper,rot,opacity} */
  function T(str, o) {
    str = String(str == null ? '' : str);
    if (o.upper) str = str.toLocaleUpperCase('pt-BR');
    if (!str.trim()) return '';
    const font = o.font || 'f600'; let size = o.size || 60; const ls = o.ls || 0;
    let w = measure(str, font, size, ls * size);
    if (o.maxW && w > o.maxW) { size = size * o.maxW / w; w = o.maxW; }
    const lsp = ls * size;
    let x = o.x || 0;
    if ((o.anchor || 'middle') === 'middle') x -= w / 2; else if (o.anchor === 'end') x -= w;
    const y = o.cy != null ? o.cy + capH(font, size) / 2 : o.y;
    const f = fnt(font); const glyphs = f.stringToGlyphs(str);
    const parts = []; let cx = x; let d = '';
    glyphs.forEach((g, i) => {
      const pd = g.getPath(cx, y, size).toPathData(2);
      if (o.colors) { const c = o.colors[i % o.colors.length]; if (str[i] !== ' ') parts.push(`<path d="${pd}" fill="${c}"/>`); }
      else d += pd;
      cx += g.advanceWidth * size / f.unitsPerEm;
      if (i < glyphs.length - 1) cx += f.getKerningValue(g, glyphs[i + 1]) * size / f.unitsPerEm + lsp;
    });
    const strokeAttr = o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || size * 0.12}" stroke-linejoin="round" paint-order="stroke"` : '';
    const tr = o.rot ? ` transform="rotate(${o.rot} ${f1(x + w / 2)} ${f1(y - capH(font, size) / 2)})"` : '';
    const op = o.opacity != null ? ` opacity="${o.opacity}"` : '';
    if (o.colors) {
      const st = o.stroke ? `<g${strokeAttr.replace('paint-order="stroke"', '')} fill="${o.stroke}">${parts.map(p => p.replace(/fill="[^"]*"/, '')).join('')}</g>` : '';
      return `<g${tr}${op}>${st}${parts.join('')}</g>`;
    }
    if (o.stroke) return `<g${tr}${op}><path d="${d}" fill="${o.stroke}"${strokeAttr}/><path d="${d}" fill="${o.fill || '#fff'}"/></g>`;
    return `<path d="${d}" fill="${o.fill || '#fff'}"${tr}${op}/>`;
  }
  KIT.T = T;
  KIT.textW = (str, font, size, ls) => measure(String(str), font, size, (ls || 0) * size);

  function wrap(str, font, size, maxW) {
    const words = String(str || '').split(/\s+/).filter(Boolean); const lines = []; let cur = '';
    for (const wd of words) { const t = cur ? cur + ' ' + wd : wd; if (measure(t, font, size, 0) > maxW && cur) { lines.push(cur); cur = wd; } else cur = t; }
    if (cur) lines.push(cur); return lines;
  }
  KIT.wrap = wrap;

  // ───────────────────────── Primitivas ─────────────────────────
  const rr = (x, y, w, h, r, fill, extra) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${f1(r)}" fill="${fill}"${extra || ''}/>`;
  KIT.rr = rr;
  function rrPath(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    return `M${f1(x + r)} ${f1(y)}H${f1(x + w - r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + w)} ${f1(y + r)}V${f1(y + h - r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + w - r)} ${f1(y + h)}H${f1(x + r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x)} ${f1(y + h - r)}V${f1(y + r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + r)} ${f1(y)}Z`;
  }
  KIT.rrPath = rrPath;
  const circPath = (cx, cy, r) => `M${f1(cx - r)} ${f1(cy)}a${f1(r)} ${f1(r)} 0 1 0 ${f1(2 * r)} 0a${f1(r)} ${f1(r)} 0 1 0 ${f1(-2 * r)} 0Z`;
  KIT.circPath = circPath;
  function archPath(x, y, w, h) { const r = w / 2; return `M${f1(x)} ${f1(y + h)}V${f1(y + r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x + w)} ${f1(y + r)}V${f1(y + h)}Z`; }
  KIT.archPath = archPath;

  function star(cx, cy, r, fill, rot, ledge) {
    const pts = [];
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5; const q = i % 2 ? r * 0.5 : r; pts.push(f1(cx + q * Math.cos(a)) + ' ' + f1(cy + q * Math.sin(a))); }
    const d = 'M' + pts.join('L') + 'Z';
    const t = rot ? ` transform="rotate(${rot} ${f1(cx)} ${f1(cy)})"` : '';
    const L = ledge ? `<path d="${d}" fill="${shade(fill, -0.25)}" stroke="${shade(fill, -0.25)}" stroke-width="${f1(r * 0.24)}" stroke-linejoin="round" transform="translate(0 ${f1(r * 0.09)})"/>` : '';
    return `<g${t}>${L}<path d="${d}" fill="${fill}" stroke="${fill}" stroke-width="${f1(r * 0.24)}" stroke-linejoin="round"/></g>`;
  }
  KIT.star = star;

  const HEART = 'M0 0.36C-0.2 0.2-0.55-0.02-0.55-0.27C-0.55-0.47-0.4-0.6-0.25-0.6C-0.12-0.6-0.04-0.53 0-0.44C0.04-0.53 0.12-0.6 0.25-0.6C0.4-0.6 0.55-0.47 0.55-0.27C0.55-0.02 0.2 0.2 0 0.36Z';
  function heart(cx, cy, s, fill, rot, ledge) {
    const t = `translate(${f1(cx)} ${f1(cy + s * 0.1)}) rotate(${rot || 0}) scale(${f1(s)})`;
    const L = ledge ? `<path d="${HEART}" fill="${shade(fill, -0.25)}" transform="translate(0 0.07)"/>` : '';
    return `<g transform="${t}">${L}<path d="${HEART}" fill="${fill}"/></g>`;
  }
  KIT.heart = heart;

  function sparkle(cx, cy, r, fill, rot) {
    const k = r * 0.16;
    const d = `M0 ${-r}C${k} ${-k} ${k} ${-k} ${r} 0C${k} ${k} ${k} ${k} 0 ${r}C${-k} ${k} ${-k} ${k} ${-r} 0C${-k} ${-k} ${-k} ${-k} 0 ${-r}Z`;
    return `<path d="${d}" fill="${fill}" transform="translate(${f1(cx)} ${f1(cy)}) rotate(${rot || 0})"/>`;
  }
  KIT.sparkle = sparkle;

  function snowflake(cx, cy, r, col, sw, rot) {
    sw = sw || r * 0.13; let d = '';
    for (let i = 0; i < 6; i++) {
      const a = (i * 60 + (rot || 0)) * Math.PI / 180; const c = Math.cos(a), s = Math.sin(a);
      const P2 = (t, off) => { const px = cx + c * r * t, py = cy + s * r * t; return [px, py]; };
      const [ex, ey] = P2(1); d += `M${f1(cx)} ${f1(cy)}L${f1(ex)} ${f1(ey)}`;
      for (const t of [0.5, 0.75]) {
        const [bx, by] = P2(t); const L = r * (t === 0.5 ? 0.3 : 0.2);
        for (const sg of [-1, 1]) { const b = a + sg * 0.75; d += `M${f1(bx)} ${f1(by)}L${f1(bx + Math.cos(b) * L)} ${f1(by + Math.sin(b) * L)}`; }
      }
    }
    return `<path d="${d}" stroke="${col}" stroke-width="${f1(sw)}" stroke-linecap="round" fill="none"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(sw * 1.1)}" fill="${col}"/>`;
  }
  KIT.snowflake = snowflake;

  function ornament(cx, cy, r, col, opts) {
    opts = opts || {}; const g = uid('og'); const c2 = uid('oc');
    const band = opts.band !== false;
    return `<g>
      <defs><radialGradient id="${g}" cx="0.36" cy="0.32" r="0.75"><stop offset="0" stop-color="${shade(col, 0.28)}"/><stop offset="0.55" stop-color="${col}"/><stop offset="1" stop-color="${shade(col, -0.32)}"/></radialGradient>
      <clipPath id="${c2}"><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}"/></clipPath></defs>
      ${opts.string ? `<path d="M${f1(cx)} ${f1(cy - r * 1.05)}V${f1(cy - r - opts.string)}" stroke="${opts.stringCol || P.gold}" stroke-width="${f1(r * 0.06)}" stroke-linecap="round"/>` : ''}
      <circle cx="${f1(cx)}" cy="${f1(cy - r * 1.02)}" r="${f1(r * 0.12)}" fill="none" stroke="${P.goldD}" stroke-width="${f1(r * 0.05)}"/>
      ${rr(cx - r * 0.24, cy - r * 1.06, r * 0.48, r * 0.24, r * 0.05, P.gold)}
      ${rr(cx - r * 0.24, cy - r * 0.9, r * 0.48, r * 0.06, r * 0.02, P.goldD)}
      <circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="url(#${g})"/>
      ${band ? `<g clip-path="url(#${c2})" opacity="0.9"><rect x="${f1(cx - r)}" y="${f1(cy - r * 0.16)}" width="${f1(2 * r)}" height="${f1(r * 0.32)}" fill="${opts.bandCol || P.white}" opacity="0.85"/>
        ${[...Array(7)].map((_, i) => `<circle cx="${f1(cx - r + (i + 0.5) * 2 * r / 7)}" cy="${f1(cy)}" r="${f1(r * 0.07)}" fill="${col}"/>`).join('')}</g>` : ''}
      <ellipse cx="${f1(cx - r * 0.38)}" cy="${f1(cy - r * 0.42)}" rx="${f1(r * 0.2)}" ry="${f1(r * 0.12)}" fill="#fff" opacity="0.55" transform="rotate(-35 ${f1(cx - r * 0.38)} ${f1(cy - r * 0.42)})"/>
    </g>`;
  }
  KIT.ornament = ornament;

  function gift(x, y, w, col, rib, opts) {
    opts = opts || {}; const h = w * 0.78; rib = rib || P.yellow;
    const lidH = w * 0.22; const d = shade(col, -0.22);
    return `<g>
      ${rr(x, y + lidH * 0.7, w, h, w * 0.06, d)}
      ${rr(x, y + lidH * 0.6, w, h - lidH * 0.08, w * 0.06, col)}
      ${rr(x + w * 0.42, y + lidH * 0.6, w * 0.16, h - lidH * 0.05, 0, rib)}
      ${rr(x - w * 0.05, y, w * 1.1, lidH, w * 0.05, shade(col, 0.1))}
      ${rr(x - w * 0.05, y + lidH * 0.78, w * 1.1, lidH * 0.22, 0, d, ' opacity="0.45"')}
      ${rr(x + w * 0.42, y, w * 0.16, lidH, 0, rib)}
      ${bow(x + w * 0.5, y + 2, w * 0.42, rib)}
    </g>`;
  }
  KIT.gift = gift;

  function bow(cx, cy, s, col) {
    const d = shade(col, -0.2);
    return `<g transform="translate(${f1(cx)} ${f1(cy)}) scale(${f1(s / 100)})">
      <path d="M-6 6C-22 30-30 50-34 68L-18 60L-8 74C-4 50-2 28 0 8Z" fill="${d}"/>
      <path d="M6 6C22 30 30 50 34 68L18 60L8 74C4 50 2 28 0 8Z" fill="${d}"/>
      <path d="M0 0C-18-28-52-34-54-12C-56 8-26 12 0 2Z" fill="${col}"/>
      <path d="M0 0C18-28 52-34 54-12C56 8 26 12 0 2Z" fill="${col}"/>
      <path d="M-4-2C-18-16-38-20-42-12" stroke="${d}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M4-2C18-16 38-20 42-12" stroke="${d}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <rect x="-11" y="-10" width="22" height="20" rx="8" fill="${shade(col, -0.05)}"/>
    </g>`;
  }
  KIT.bow = bow;

  function candyCane(x, y, h, rot) {
    const w = h * 0.36, sw = h * 0.13; const m = uid('cc');
    const d = `M${f1(x)} ${f1(y + h)}V${f1(y + w * 0.5)}A${f1(w * 0.5)} ${f1(w * 0.5)} 0 0 1 ${f1(x + w)} ${f1(y + w * 0.5)}V${f1(y + w * 0.75)}`;
    return `<g transform="rotate(${rot || 0} ${f1(x + w / 2)} ${f1(y + h / 2)})">
      <path d="${d}" stroke="${shade(P.xred, -0.35)}" stroke-width="${f1(sw * 1.18)}" fill="none" stroke-linecap="round"/>
      <path d="${d}" stroke="#fff" stroke-width="${f1(sw)}" fill="none" stroke-linecap="round"/>
      <path d="${d}" stroke="${P.xred}" stroke-width="${f1(sw)}" fill="none" stroke-dasharray="${f1(sw * 0.55)} ${f1(sw * 0.6)}"/>
      <path d="${d}" stroke="#fff" stroke-width="${f1(sw * 0.22)}" fill="none" stroke-linecap="round" opacity="0.5" transform="translate(${f1(-sw * 0.22)} 0)"/>
    </g>`;
  }
  KIT.candyCane = candyCane;

  function bell(cx, cy, s, col, rot) {
    const d = shade(col, -0.28), l = shade(col, 0.3);
    return `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${rot || 0}) scale(${f1(s / 100)})">
      <circle cx="0" cy="44" r="12" fill="${d}"/>
      <path d="M-46 38C-40 30-36 18-36-4C-36-30-20-46 0-46C20-46 36-30 36-4C36 18 40 30 46 38C46 46-46 46-46 38Z" fill="${col}"/>
      <path d="M-46 38C-40 30-36 18-36-4" stroke="${d}" stroke-width="0" fill="none"/>
      <path d="M-48 36H48C50 44 46 48 40 48H-40C-46 48-50 44-48 36Z" fill="${d}"/>
      <path d="M-22-28C-28-18-28 0-27 14" stroke="${l}" stroke-width="7" stroke-linecap="round" fill="none" opacity="0.8"/>
      <circle cx="0" cy="-50" r="9" fill="none" stroke="${d}" stroke-width="5"/>
    </g>`;
  }
  KIT.bell = bell;

  function bells(cx, cy, s) {
    return `<g>${bell(cx - s * 0.32, cy + s * 0.12, s * 0.8, P.gold, -18)}${bell(cx + s * 0.32, cy + s * 0.12, s * 0.8, P.gold, 18)}${holly(cx, cy - s * 0.38, s * 0.7)}</g>`;
  }
  KIT.bells = bells;

  function holly(cx, cy, s) {
    const leaf = 'M0 0C10-14 26-14 32-10C34-4 44 0 50 0C44 4 34 4 32 10C26 14 10 14 0 0Z';
    return `<g transform="translate(${f1(cx)} ${f1(cy)}) scale(${f1(s / 100)})">
      <path d="${leaf}" fill="${P.pine}" transform="rotate(-25)"/><path d="${leaf}" fill="${P.green}" transform="rotate(205)"/>
      <path d="M2 0L38-16M-2 0L-38-16" stroke="${P.pineD}" stroke-width="2.5" opacity="0.6"/>
      <circle cx="-6" cy="4" r="10" fill="${P.xred}"/><circle cx="8" cy="6" r="10" fill="${P.red}"/><circle cx="1" cy="-7" r="10" fill="${P.xred}"/>
      <circle cx="-9" cy="1" r="3" fill="#fff" opacity="0.6"/><circle cx="5" cy="3" r="3" fill="#fff" opacity="0.6"/><circle cx="-2" cy="-10" r="3" fill="#fff" opacity="0.6"/>
    </g>`;
  }
  KIT.holly = holly;

  function tree(cx, by, h, opts) {
    opts = opts || {}; const w = h * 0.72; const col = opts.col || P.pine; const r = rng(opts.seed || 7);
    const tiers = [[0.18, 0.62, 0.36], [0.42, 0.84, 0.3], [0.66, 1.0, 0.25]];
    let s = `<g>`;
    s += rr(cx - h * 0.06, by - h * 0.1, h * 0.12, h * 0.12, h * 0.02, P.brown);
    for (let i = tiers.length - 1; i >= 0; i--) {
      const [top, base, hh] = tiers[i]; const tw = w * base; const yb = by - h * 0.08 - (2 - i) * h * 0.23; const yt = yb - h * hh;
      const pts = `${f1(cx)} ${f1(yt)} ${f1(cx + tw / 2)} ${f1(yb)} ${f1(cx - tw / 2)} ${f1(yb)}`;
      s += `<polygon points="${pts}" fill="${shade(col, -0.25)}" stroke="${shade(col, -0.25)}" stroke-width="${f1(h * 0.06)}" stroke-linejoin="round" transform="translate(0 ${f1(h * 0.02)})"/>`;
      s += `<polygon points="${pts}" fill="${col}" stroke="${col}" stroke-width="${f1(h * 0.06)}" stroke-linejoin="round"/>`;
      if (opts.snow) s += `<path d="M${f1(cx - tw * 0.12)} ${f1(yt + h * 0.06)}Q${f1(cx)} ${f1(yt - h * 0.03)} ${f1(cx + tw * 0.12)} ${f1(yt + h * 0.06)}" stroke="#fff" stroke-width="${f1(h * 0.05)}" stroke-linecap="round" fill="none"/>`;
      // guirlanda
      s += `<path d="M${f1(cx - tw * 0.36)} ${f1(yb - h * 0.03)}Q${f1(cx)} ${f1(yb - h * 0.12 + h * 0.08)} ${f1(cx + tw * 0.3)} ${f1(yb - h * 0.12)}" stroke="${P.gold}" stroke-width="${f1(h * 0.018)}" fill="none" stroke-linecap="round" opacity="0.9"/>`;
      for (let k = 0; k < 3; k++) {
        const px = cx + (r() - 0.5) * tw * 0.55, py = yb - h * 0.05 - r() * h * hh * 0.45;
        s += `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(h * 0.032)}" fill="${FUN[(i * 3 + k) % FUN.length]}"/><circle cx="${f1(px - h * 0.01)}" cy="${f1(py - h * 0.01)}" r="${f1(h * 0.01)}" fill="#fff" opacity="0.7"/>`;
      }
    }
    s += star(cx, by - h * 0.08 - 2 * h * 0.23 - h * 0.25 - h * 0.02, h * 0.1, P.yellow, 0, true);
    return s + `</g>`;
  }
  KIT.tree = tree;

  /** Gorro de Natal. (x,y)=centro da base do pompom-faixa; w=largura da faixa */
  function santaHat(cx, cy, w, rot, mode) {
    const red = mode === 'white' ? '#fff' : P.xred; const redD = mode === 'white' ? '#fff' : P.xredD; const fur = '#fff';
    const s = w / 200;
    return `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${rot || 0}) scale(${f1(s)})">
      <path d="M-86 -6C-80 -70-40 -120 10 -138C52 -152 98 -140 120 -104C128 -90 124 -74 116 -70C104 -98 76 -106 52 -92C76 -64 90 -30 88 -6Z" fill="${red}"/>
      ${mode === 'white' ? '' : `<path d="M10 -138C52 -152 98 -140 120 -104C128 -90 124 -74 116 -70C104 -98 76 -106 52 -92C40 -110 26 -128 10 -138Z" fill="${redD}" opacity="0.55"/>
      <path d="M-58 -40C-48 -80-22 -108 8 -122" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity="0.18"/>`}
      <circle cx="118" cy="-70" r="${mode === 'white' ? 26 : 28}" fill="${fur}"/>
      ${mode === 'white' ? '' : `<circle cx="110" cy="-78" r="9" fill="#EDEFF5"/><circle cx="126" cy="-62" r="7" fill="#E3E6EE"/>`}
      <rect x="-104" y="-20" width="208" height="44" rx="22" fill="${fur}"/>
      ${mode === 'white' ? '' : `<path d="M-94 14C-60 22 60 22 94 14" stroke="#DCE0EA" stroke-width="8" stroke-linecap="round" fill="none"/>
      ${[-70, -30, 10, 50, 86].map((x, i) => `<circle cx="${x}" cy="${-2 + (i % 2) * 6}" r="5" fill="#E3E6EE"/>`).join('')}`}
    </g>`;
  }
  KIT.santaHat = santaHat;

  /** Varal de luzes de (x1,y1) a (x2,y2) com caimento sag */
  function lights(x1, y1, x2, y2, n, sag, o) {
    o = o || {}; const cols = o.cols || [P.red, P.yellow, P.green, P.blue, P.pink, P.orange];
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + sag * 2;
    const wire = o.wire || P.pineD; const sz = o.size || 18;
    let s = `<path d="M${f1(x1)} ${f1(y1)}Q${f1(mx)} ${f1(my)} ${f1(x2)} ${f1(y2)}" stroke="${wire}" stroke-width="${f1(sz * 0.22)}" fill="none" stroke-linecap="round"/>`;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n; const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2; const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
      const dx = 2 * (1 - t) * (mx - x1) + 2 * t * (x2 - mx), dy = 2 * (1 - t) * (my - y1) + 2 * t * (y2 - my);
      let ang = Math.atan2(dy, dx) * 180 / Math.PI; const sw = (i % 2 ? 1 : -1) * 14;
      const c = cols[i % cols.length]; const on = o.on ? o.on(i) : 1;
      s += `<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(ang + sw)})">
        ${o.glow !== false ? `<ellipse cx="0" cy="${f1(sz * 1.15)}" rx="${f1(sz * 1.25)}" ry="${f1(sz * 1.45)}" fill="${c}" opacity="${f1(0.22 * on)}"/>` : ''}
        <rect x="${f1(-sz * 0.32)}" y="0" width="${f1(sz * 0.64)}" height="${f1(sz * 0.5)}" rx="${f1(sz * 0.1)}" fill="${o.cap || '#5B6170'}"/>
        <ellipse cx="0" cy="${f1(sz * 1.15)}" rx="${f1(sz * 0.52)}" ry="${f1(sz * 0.78)}" fill="${on > 0.5 ? c : shade(c, -0.35)}"/>
        <ellipse cx="${f1(-sz * 0.16)}" cy="${f1(sz * 0.95)}" rx="${f1(sz * 0.13)}" ry="${f1(sz * 0.26)}" fill="#fff" opacity="${f1(0.65 * on)}"/>
      </g>`;
    }
    return s;
  }
  KIT.lights = lights;

  /** Faixa de pinheiro (guirlanda) ao longo de uma polilinha */
  function garland(pts, o) {
    o = o || {}; const r = rng(o.seed || 3); const th = o.th || 34; let s = '';
    const segs = []; let L = 0;
    for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]); segs.push([a, b, l, L]); L += l; }
    const at = (d) => { for (const [a, b, l, s0] of segs) if (d <= s0 + l) { const t = (d - s0) / l; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(b[1] - a[1], b[0] - a[0])]; } const [a, b] = segs[segs.length - 1]; return [b[0], b[1], 0]; };
    const step = th * 0.42; const needles = [];
    for (let d = 0; d <= L; d += step) {
      const [x, y, ang] = at(d);
      for (let k = 0; k < 4; k++) {
        const a2 = ang + (r() - 0.5) * 2.6; const len = th * (0.55 + r() * 0.45); const col = [P.pineD, P.pine, '#2C9A4E', P.pine][k];
        needles.push(`<path d="M${f1(x)} ${f1(y)}l${f1(Math.cos(a2) * len)} ${f1(Math.sin(a2) * len)}" stroke="${col}" stroke-width="${f1(th * 0.2)}" stroke-linecap="round"/>`);
        needles.push(`<path d="M${f1(x)} ${f1(y)}l${f1(-Math.cos(a2) * len * 0.8)} ${f1(-Math.sin(a2) * len * 0.8)}" stroke="${col}" stroke-width="${f1(th * 0.2)}" stroke-linecap="round"/>`);
      }
    }
    s += `<g>${needles.join('')}</g>`;
    if (o.berries !== false) {
      let k = 0;
      for (let d = th; d < L - th / 2; d += th * (o.gap || 2.4)) {
        const [x, y] = at(d); const c = o.cols ? o.cols[k % o.cols.length] : [P.xred, P.gold, P.red, P.blue][k % 4]; k++;
        s += `<circle cx="${f1(x + (r() - 0.5) * th * 0.5)}" cy="${f1(y + (r() - 0.5) * th * 0.5)}" r="${f1(th * 0.26)}" fill="${c}"/>`;
      }
    }
    return s;
  }
  KIT.garland = garland;

  function snowCap(x, y, w, h, seed) {
    const r = rng(seed || 11); let s = `<g fill="#fff">`;
    s += rr(x - h * 0.15, y - h * 0.45, w + h * 0.3, h * 0.9, h * 0.45, '#fff');
    const n = Math.max(2, Math.round(w / (h * 1.6)));
    for (let i = 0; i < n; i++) { const px = x + (i + 0.3 + r() * 0.4) * w / n; s += `<circle cx="${f1(px)}" cy="${f1(y + h * 0.35)}" r="${f1(h * (0.3 + r() * 0.25))}"/>`; }
    for (let i = 0; i < n; i++) { const px = x + (i + 0.5) * w / n; s += `<circle cx="${f1(px)}" cy="${f1(y - h * 0.35)}" r="${f1(h * (0.35 + r() * 0.2))}"/>`; }
    return s + `</g><path d="M${f1(x)} ${f1(y + h * 0.3)}H${f1(x + w)}" stroke="#DCE6F2" stroke-width="${f1(h * 0.12)}" stroke-linecap="round" opacity="0.6"/>`;
  }
  KIT.snowCap = snowCap;

  /** Morros de neve na base. */
  function snowHills(W, y, H, seed, col) {
    const r = rng(seed || 5); col = col || '#fff';
    let d = `M0 ${f1(H)}V${f1(y + 30)}`; let x = 0;
    while (x < W) { const w = 180 + r() * 220; const h = 30 + r() * 60; d += `Q${f1(x + w / 2)} ${f1(y - h)} ${f1(Math.min(W, x + w))} ${f1(y + 20 + r() * 20)}`; x += w; }
    d += `V${f1(H)}Z`;
    let d2 = `M0 ${f1(H)}V${f1(y + 70)}`; x = -60;
    while (x < W) { const w = 240 + r() * 200; const h = 20 + r() * 40; d2 += `Q${f1(x + w / 2)} ${f1(y + 40 - h)} ${f1(Math.min(W, x + w))} ${f1(y + 60 + r() * 20)}`; x += w; }
    d2 += `V${f1(H)}Z`;
    return `<path d="${d}" fill="${col === '#fff' ? '#E4EEF8' : shade(col, -0.08)}"/><path d="${d2}" fill="${col}"/>`;
  }
  KIT.snowHills = snowHills;

  /** Neve caindo (pontos) */
  function snowDots(W, H, n, seed, o) {
    o = o || {}; const r = rng(seed || 1); let s = `<g fill="${o.col || '#fff'}">`;
    for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H, rad = (o.min || 3) + r() * ((o.max || 9) - (o.min || 3)); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rad)}" opacity="${f1((o.op || 0.85) * (0.45 + r() * 0.55))}"/>`; }
    return s + '</g>';
  }
  KIT.snowDots = snowDots;

  /** Confete CRIA (estrelas, corações, bolinhas, rabiscos) */
  function confetti(W, H, n, seed, o) {
    o = o || {}; const r = rng(seed || 2); const cols = o.cols || FUN; let s = '<g>';
    const avoid = o.avoid || [];
    for (let i = 0; i < n; i++) {
      let x, y, tries = 0;
      do { x = r() * W; y = r() * H; tries++; } while (tries < 20 && avoid.some(a => x > a[0] - 30 && x < a[0] + a[2] + 30 && y > a[1] - 30 && y < a[1] + a[3] + 30));
      const c = cols[Math.floor(r() * cols.length)]; const k = r(); const sz = (o.size || 22) * (0.6 + r() * 0.8); const op = o.op || 1;
      if (k < 0.25) s += `<g opacity="${op}">${star(x, y, sz, c, r() * 60)}</g>`;
      else if (k < 0.42) s += `<g opacity="${op}">${heart(x, y, sz * 1.6, c, (r() - 0.5) * 40)}</g>`;
      else if (k < 0.62) s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(sz * 0.45)}" fill="${c}" opacity="${op}"/>`;
      else if (k < 0.78) s += `<g opacity="${op}">${sparkle(x, y, sz * 0.9, c, r() * 45)}</g>`;
      else if (k < 0.9) s += `<path d="M${f1(x - sz)} ${f1(y)}q${f1(sz * 0.5)} ${f1(-sz * 0.6)} ${f1(sz)} 0t${f1(sz)} 0" stroke="${c}" stroke-width="${f1(sz * 0.32)}" fill="none" stroke-linecap="round" opacity="${op}" transform="rotate(${f1(r() * 180)} ${f1(x)} ${f1(y)})"/>`;
      else s += `<g opacity="${op}">${snowflake(x, y, sz * 0.9, c, sz * 0.16)}</g>`;
    }
    return s + '</g>';
  }
  KIT.confetti = confetti;

  /** Etiqueta estilo CRIA: retângulo arredondado colorido com "degrau" e texto */
  function tag(cx, cy, text, o) {
    o = o || {}; const font = o.font || 'memo'; const size = o.size || 64; const padX = o.padX != null ? o.padX : size * 0.42;
    const up = o.upper !== false; const str = up ? String(text).toLocaleUpperCase('pt-BR') : String(text);
    let tw = KIT.textW(str, font, size, o.ls || 0.02); if (o.maxW && tw > o.maxW) tw = o.maxW;
    const h = o.h || size * 1.12; const w = o.w || tw + padX * 2; const fill = o.fill || P.orange; const r = o.r != null ? o.r : h * 0.24;
    const x = cx - w / 2, y = cy - h / 2;
    const tr = o.rot ? ` transform="rotate(${o.rot} ${f1(cx)} ${f1(cy)})"` : '';
    const ledge = o.ledge !== false ? rr(x, y + h * 0.1, w, h, r, o.ledgeCol || shade(fill, -0.28)) : '';
    const border = o.border ? rr(x - o.border, y - o.border, w + 2 * o.border, h + 2 * o.border + (o.ledge !== false ? h * 0.1 : 0), r + o.border, o.borderCol || '#fff') : '';
    const tc = o.color || '#fff'; const weak = fill.startsWith('#') && contrast(fill, tc) < 3;
    const sh = weak ? T(str, { x: cx, cy: cy + (o.dy || 0) + size * 0.05, size, font, fill: shade(fill, -0.5), ls: o.ls || 0.02, maxW: o.maxW, opacity: 0.55 }) : '';
    return `<g${tr}>${border}${ledge}${rr(x, y, w, h, r, fill)}${sh}${T(str, { x: cx, cy: cy + (o.dy || 0), size, font, fill: tc, ls: o.ls || 0.02, maxW: o.maxW })}</g>`;
  }
  KIT.tag = tag;
  KIT.tagW = (text, o) => { o = o || {}; const size = o.size || 64; const padX = o.padX != null ? o.padX : size * 0.42; return KIT.textW(o.upper === false ? text : String(text).toLocaleUpperCase('pt-BR'), o.font || 'memo', size, o.ls || 0.02) + padX * 2; };

  // ───────────────────────── LOGO (redesenhado em vetor) ─────────────────────────
  /** mode: 'color' | 'white' | 'mono:#hex' ; xmas: adereços natalinos ; feliz: "Feliz Natal" */
  function logo(o) {
    o = o || {}; const mode = o.mode || 'color'; const xmas = o.xmas !== false;
    const W = mode === 'color' ? null : (mode === 'white' ? '#FFFFFF' : mode.split(':')[1]);
    const c = (col) => W || col; const m = uid('lm');
    const cuts = []; // recortes (transparência) usados nas versões monocromáticas
    let s = '';
    // chão
    s += `<path d="M200 805.5H880" stroke="${c(P.orange)}" stroke-width="11" stroke-linecap="round"/>`;
    // colunas
    for (let i = 0; i < 6; i++) { const x = 246 + i * 30; s += rr(x, 614, 16, 169, 8, c(P.green)); s += rr(668 + i * 30, 614, 16, 169, 8, c(P.green)); }
    // vigas
    s += rr(230, 555, 214, 44, 10, c(P.orange)) + rr(636, 555, 214, 44, 10, c(P.orange));
    // torre central (moldura)
    s += `<path d="M440 800V488A18 18 0 0 1 458 470H622A18 18 0 0 1 640 488V800H622V531H458V800Z" fill="${c(P.green)}"/>`;
    // portão
    s += `<path d="M473.5 640H616.5" stroke="${c(P.blue)}" stroke-width="6" stroke-linecap="round"/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M${480.5 + i * 26} 641V796" stroke="${c(P.blue)}" stroke-width="5" stroke-linecap="round"/>`;
    // placa com coração
    s += rr(455, 400, 170, 58, 29, c(P.blue));
    const heartSvg = `<path d="${HEART}" transform="translate(540 432) scale(50)" fill="${W ? '#000' : P.red}"/>`;
    if (W) cuts.push(heartSvg); else s += heartSvg;
    if (xmas) {
      // neve nas vigas e no topo da torre
      const caps = snowCap(232, 552, 210, 16, 3) + snowCap(638, 552, 210, 16, 9) + snowCap(444, 468, 192, 18, 5);
      if (W) { cuts.push(`<path d="M226 569H446M632 569H854M438 486H642" stroke="#000" stroke-width="7"/>`); }
      s += caps;
      // guirlanda na porta
      const wr = `<circle cx="540" cy="584" r="27" fill="none" stroke="${c(P.pine)}" stroke-width="13"/>` +
        (W ? '' : [0, 60, 120, 180, 240, 300].map(a => `<circle cx="${f1(540 + 27 * Math.cos(a * Math.PI / 180))}" cy="${f1(584 + 27 * Math.sin(a * Math.PI / 180))}" r="4.5" fill="${a % 120 ? P.yellow : P.red}"/>`).join('')) +
        bow(540, 611, 26, W || P.xred);
      s += wr;
      // varais de luz
      if (!W) {
        s += lights(232, 601, 440, 601, 6, 9, { size: 11, wire: '#3D4352' });
        s += lights(640, 601, 848, 601, 6, 9, { size: 11, wire: '#3D4352' });
      } else {
        s += lights(232, 601, 440, 601, 6, 9, { size: 11, wire: W, cols: [W], cap: W, glow: false });
        s += lights(640, 601, 848, 601, 6, 9, { size: 11, wire: W, cols: [W], cap: W, glow: false });
      }
      // gorro na placa
      s += santaHat(548, 410, 128, 8, W ? 'white' : 'color');
      if (W) cuts.push(`<g transform="translate(548 410) rotate(8) scale(0.64)"><path d="M-86 -6C-80 -70-40 -120 10 -138C52 -152 98 -140 120 -104" fill="none" stroke="#000" stroke-width="10"/><rect x="-108" y="-24" width="216" height="52" rx="26" fill="none" stroke="#000" stroke-width="10"/><circle cx="118" cy="-70" r="34" fill="none" stroke="#000" stroke-width="10"/></g>`);
      // brilhos
      const sp = W ? [W, W, W, W] : [P.yellow, P.blue, P.red, P.green];
      s += sparkle(205, 470, 18, sp[0], 0) + sparkle(880, 455, 22, sp[1], 0) + sparkle(250, 405, 11, sp[2], 0) + sparkle(838, 395, 12, sp[3], 0);
      s += star(168, 545, 13, W || P.yellow, 10) + star(912, 560, 11, W || P.orange, -12);
    }
    // tipografia
    const LC = W ? null : [P.red, P.blue, P.orange, P.green, P.red, P.blue];
    const ty = xmas ? -44 : 0;
    s += T('CRECHE', { x: 540, cy: 215 + ty, size: 52, font: 'f600', ls: 0.36, colors: LC || [W] });
    const GC = W ? null : [P.red, P.blue, P.orange, P.green, P.red, P.blue, P.red, P.orange, P.green, P.red, P.blue, P.orange, P.green, P.red];
    s += T('Gilmar Ribeiro', { x: 540, y: 345 + ty, size: 112, font: 'f600', ls: 0.0, colors: GC || [W] });
    if (o.feliz) {
      s += T('Feliz Natal', { x: 540, y: 935, size: 96, font: 'script', fill: W || P.xred });
    }
    if (W && cuts.length) {
      return `<defs><mask id="${m}" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1080"><rect width="1080" height="1080" fill="#fff"/>${cuts.join('')}</mask></defs><g mask="url(#${m})">${s}</g>`;
    }
    return s;
  }
  KIT.logo = logo;
  KIT.LOGO_BOX = { x: 150, y: 140, w: 780, h: 690 }; // área útil (sem "Feliz Natal")

  /** Logo posicionado: encaixa a caixa do logo em (x,y,w) */
  function logoAt(x, y, w, o) {
    o = o || {}; const B = o.feliz ? { x: 150, y: 140, w: 780, h: 830 } : KIT.LOGO_BOX; const s = w / B.w;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(4)}) translate(${-B.x} ${-B.y})">${logo(o)}</g>`;
  }
  KIT.logoAt = logoAt;
  KIT.logoH = (w, o) => w / KIT.LOGO_BOX.w * ((o && o.feliz) ? 830 : KIT.LOGO_BOX.h);

  /** Marca compacta (prédio + nome em uma linha) */
  function mark(x, y, h, col) {
    col = col || '#fff'; const s = h / 100;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})">
      <path d="M2 98H118" stroke="${col}" stroke-width="5" stroke-linecap="round"/>
      ${[0, 1, 2].map(i => rr(8 + i * 10, 56, 6, 38, 3, col) + rr(88 + i * 10, 56, 6, 38, 3, col)).join('')}
      ${rr(4, 40, 112, 12, 4, col)}
      <path d="M40 98V30A6 6 0 0 1 46 24H74A6 6 0 0 1 80 30V98H72V40H48V98Z" fill="${col}"/>
      ${rr(42, 2, 36, 16, 8, col)}
    </g>${T('Creche Gilmar Ribeiro', { x: x + 134 * s, cy: y + 58 * s, size: 44 * s, font: 'f600', fill: col, anchor: 'start' })}`;
  }
  KIT.mark = mark;
  KIT.markW = (h) => h / 100 * 134 + KIT.textW('Creche Gilmar Ribeiro', 'f600', 44 * h / 100);

  // ───────────────────────── Fundos ─────────────────────────
  function bgFill(W, H, kind, seed) {
    const g = uid('bg'); seed = seed || 1;
    if (kind === 'red') return `<defs><radialGradient id="${g}" cx="0.5" cy="0.38" r="0.85"><stop offset="0" stop-color="#E8293F"/><stop offset="0.6" stop-color="${P.xred}"/><stop offset="1" stop-color="#97081F"/></radialGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#${g})"/>${pattern(W, H, 'snowflakes', seed, '#fff', 0.08)}${snowDots(W, H, Math.round(W * H / 9000), seed + 3, { op: 0.75 })}`;
    if (kind === 'green') return `<defs><radialGradient id="${g}" cx="0.5" cy="0.4" r="0.85"><stop offset="0" stop-color="#2A9150"/><stop offset="0.65" stop-color="${P.pine}"/><stop offset="1" stop-color="${P.pineD}"/></radialGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#${g})"/>${pattern(W, H, 'stars', seed, P.gold, 0.16)}${snowDots(W, H, Math.round(W * H / 12000), seed + 3, { op: 0.6 })}`;
    if (kind === 'night') return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.nightD}"/><stop offset="0.7" stop-color="${P.night}"/><stop offset="1" stop-color="${P.blue}"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#${g})"/>${snowDots(W, H, Math.round(W * H / 6000), seed + 3, { op: 0.8, min: 2, max: 7 })}${pattern(W, H, 'sparkles', seed, '#FFE9A8', 0.5)}`;
    if (kind === 'cream') return `<rect width="${W}" height="${H}" fill="${P.cream}"/>${confetti(W, H, Math.round(W * H / 26000), seed + 9, { op: 0.9 })}`;
    if (kind === 'white') return `<rect width="${W}" height="${H}" fill="#fff"/>${confetti(W, H, Math.round(W * H / 30000), seed + 9, { op: 0.85 })}`;
    if (kind === 'stripes') { // listras doce
      let s = `<rect width="${W}" height="${H}" fill="#fff"/><g transform="rotate(-30 ${W / 2} ${H / 2})">`;
      for (let x = -H; x < W + H; x += 120) s += `<rect x="${x}" y="${-H}" width="60" height="${H * 3}" fill="${P.xred}" opacity="0.9"/>`;
      return s + '</g>';
    }
    if (kind === 'blue') return `<rect width="${W}" height="${H}" fill="${P.blue}"/>${pattern(W, H, 'snowflakes', seed, '#fff', 0.14)}${snowDots(W, H, Math.round(W * H / 10000), seed + 3, { op: 0.7 })}`;
    if (kind === 'orange') return `<rect width="${W}" height="${H}" fill="${P.orange}"/>${pattern(W, H, 'stars', seed, '#fff', 0.2)}`;
    return `<rect width="${W}" height="${H}" fill="${kind}"/>`;
  }
  KIT.bgFill = bgFill;

  function pattern(W, H, kind, seed, col, op) {
    const r = rng(seed * 13 + 1); let s = `<g opacity="${op}">`; const step = kind === 'snowflakes' ? 230 : 170;
    for (let y = -40; y < H + 80; y += step) for (let x = ((y / step) % 2) * step / 2 - 40; x < W + 80; x += step) {
      const jx = x + (r() - 0.5) * 60, jy = y + (r() - 0.5) * 60;
      if (kind === 'snowflakes') s += snowflake(jx, jy, 26 + r() * 22, col, 6, r() * 30);
      else if (kind === 'stars') s += star(jx, jy, 10 + r() * 8, col, r() * 60);
      else s += sparkle(jx, jy, 6 + r() * 10, col, 0);
    }
    return s + '</g>';
  }
  KIT.pattern = pattern;

  /** Envolve camadas com furos (janelas de foto). holes: [{d}] */
  function withHoles(W, H, holes, inner) {
    if (!holes || !holes.length) return inner;
    const m = uid('hm');
    return `<defs><mask id="${m}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/>${holes.map(h => `<path d="${h}" fill="#000"${h.tr ? ` transform="${h.tr}"` : ''}/>`).join('')}</mask></defs><g mask="url(#${m})">${inner}</g>`;
  }
  KIT.withHoles = withHoles;

  KIT.wrapSVG = (W, H, inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${inner}</svg>`;
  KIT.FUN = FUN; KIT.BRAND = BRAND;
})(typeof window !== 'undefined' ? window : globalThis);
