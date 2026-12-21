/* Vinheta natalina animada da logo (fundo vermelho, design branco) — KIT.vinheta(t, W, H) → SVG */
(function (G) {
  const K = G.KIT; const P = K.P;
  const cl = (x) => Math.max(0, Math.min(1, x));
  const prog = (t, a, d) => cl((t - a) / d);
  const eOut = (x) => 1 - Math.pow(1 - x, 3);
  const eBack = (x) => { const c1 = 1.9, c3 = c1 + 1; return x <= 0 ? 0 : 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const eBounce = (x) => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; };
  const W8 = '#FFFFFF';
  // linha do tempo (s) — usada também pela trilha sonora
  const TL = { ground: 0.35, cols: 0.7, beams: 1.35, tower: 1.6, gate: 2.0, pill: 2.25, heart: 2.45, hat: 2.6, caps: 3.0, wreath: 3.15, lights: 3.25, creche: 3.4, name: 3.85, feliz: 4.75, end: 8.0 };
  K.VINHETA_TL = TL;

  function letters(str, font, size, cx, y, ls) {
    const f = K.FONTS[font]; const glyphs = f.stringToGlyphs(str); const lsp = (ls || 0) * size;
    const w = K.measure(str, font, size, lsp); let x = cx - w / 2; const out = [];
    glyphs.forEach((g, i) => {
      const adv = g.advanceWidth * size / f.unitsPerEm;
      if (str[i] !== ' ') out.push({ d: g.getPath(x, y, size).toPathData(2), cx: x + adv / 2, cy: y - K.capH(font, size) / 2 });
      x += adv; if (i < glyphs.length - 1) x += f.getKerningValue(g, glyphs[i + 1]) * size / f.unitsPerEm + lsp;
    });
    return out;
  }
  let CACHE = null;
  function cache() {
    if (CACHE) return CACHE;
    CACHE = { creche: letters('CRECHE', 'f600', 52, 540, 215 - 44 + K.capH('f600', 52) / 2, 0.36), name: letters('Gilmar Ribeiro', 'f600', 112, 540, 301, 0) };
    const fw = K.textW('Feliz Natal', 'script', 104); CACHE.feliz = { d: K.T('Feliz Natal', { x: 540, y: 950, size: 104, font: 'script', fill: W8 }), x0: 540 - fw / 2 - 20, w: fw + 40 };
    return CACHE;
  }

  K.vinheta = function (t, W, H, opts) {
    opts = opts || {}; const C = cache(); const r = K.rng(77);
    let s = K.bgFill(W, H, 'red', 5).replace(/<g fill="#fff">[\s\S]*?<\/g>$/, ''); // fundo sem neve estática
    // neve caindo
    let snow = '<g fill="#fff">';
    for (let i = 0; i < 170; i++) {
      const x0 = r() * W, y0 = r() * H, sp = 60 + r() * 140, rad = 2.5 + r() * 7, ph = r() * 6.28;
      const y = (y0 + t * sp) % (H + 20) - 10, x = x0 + Math.sin(t * 1.3 + ph) * 18;
      snow += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(1)}" opacity="${(0.35 + (rad / 9.5) * 0.6).toFixed(2)}"/>`;
    }
    snow += '</g>';
    s += snow;
    // grupo do logo
    const breathe = 1 + 0.012 * Math.sin(Math.max(0, t - 5.2) * 2.2) * cl((t - 5.2) / 0.5);
    const sc = Math.min(W, H) / 1080 * (H > W * 1.5 ? 1.14 : 0.98);
    const ty = H / 2 - 545 * sc - (H > W * 1.5 ? 40 : 0);
    let L = '';
    // chão
    const g = eOut(prog(t, TL.ground, 0.5)); if (g > 0) L += `<path d="M${540 - 340 * g} 805.5H${540 + 340 * g}" stroke="${W8}" stroke-width="11" stroke-linecap="round"/>`;
    // colunas
    for (let i = 0; i < 12; i++) {
      const side = i < 6 ? 0 : 1; const k = i % 6; const x = side ? 668 + k * 30 : 246 + k * 30; const order = side ? k : 5 - k;
      const e = eBack(prog(t, TL.cols + order * 0.06, 0.4)); if (e <= 0) continue; const h = 169 * e;
      L += K.rr(x, 783 - h, 16, h, Math.min(8, h / 2), W8);
    }
    // vigas
    const b = eOut(prog(t, TL.beams, 0.35)); if (b > 0) L += K.rr(444 - 214 * b, 555, 214 * b, 44, 10, W8) + K.rr(636, 555, 214 * b, 44, 10, W8);
    // torre
    const tw = eBack(prog(t, TL.tower, 0.45)); if (tw > 0) L += `<g transform="translate(0 800) scale(1 ${tw.toFixed(3)}) translate(0 -800)"><path d="M440 800V488A18 18 0 0 1 458 470H622A18 18 0 0 1 640 488V800H622V531H458V800Z" fill="${W8}"/></g>`;
    // portão
    const gt = prog(t, TL.gate, 0.4); if (gt > 0) {
      L += `<path d="M473.5 640H${473.5 + 143 * eOut(gt)}" stroke="${W8}" stroke-width="6" stroke-linecap="round"/>`;
      for (let i = 0; i < 6; i++) { const e = eOut(prog(t, TL.gate + 0.08 + i * 0.04, 0.3)); if (e > 0) L += `<path d="M${480.5 + i * 26} 641V${641 + 155 * e}" stroke="${W8}" stroke-width="5" stroke-linecap="round"/>`; }
    }
    // neve nas vigas/torre
    const cp = eBack(prog(t, TL.caps, 0.4)); if (cp > 0) L += `<g opacity="${cl(cp * 1.5).toFixed(2)}"><g transform="translate(0 560) scale(1 ${cp.toFixed(3)}) translate(0 -560)">${K.snowCap(232, 552, 210, 16, 3) + K.snowCap(638, 552, 210, 16, 9)}</g><g transform="translate(0 470) scale(1 ${cp.toFixed(3)}) translate(0 -470)">${K.snowCap(444, 468, 192, 18, 5)}</g></g>`;
    // placa + coração
    const pl = eBack(prog(t, TL.pill, 0.4)); if (pl > 0) L += `<g transform="translate(540 429) scale(${pl.toFixed(3)}) translate(-540 -429)">${K.rr(455, 400, 170, 58, 29, W8)}</g>`;
    const hp = eBack(prog(t, TL.heart, 0.35)); const beat = t > 5 ? 1 + 0.08 * Math.max(0, Math.sin((t - 5) * 6)) ** 8 : 1;
    if (hp > 0) L += `<path d="M0 0.36C-0.2 0.2-0.55-0.02-0.55-0.27C-0.55-0.47-0.4-0.6-0.25-0.6C-0.12-0.6-0.04-0.53 0-0.44C0.04-0.53 0.12-0.6 0.25-0.6C0.4-0.6 0.55-0.47 0.55-0.27C0.55-0.02 0.2 0.2 0 0.36Z" transform="translate(540 432) scale(${(50 * hp * beat).toFixed(2)})" fill="${P.xred}"/>`;
    // guirlanda
    const wr = eBack(prog(t, TL.wreath, 0.4)); if (wr > 0) L += `<g transform="translate(540 590) scale(${wr.toFixed(3)}) translate(-540 -590)"><circle cx="540" cy="584" r="27" fill="none" stroke="${W8}" stroke-width="13"/>${K.bow(540, 611, 26, W8)}</g>`;
    // luzes (lâmpadas coloridas e piscando)
    const lp = prog(t, TL.lights, 0.5); if (lp > 0) {
      const n = Math.ceil(lp * 6);
      const on = (i) => t < TL.lights + 0.8 ? 1 : (Math.sin(t * 5 + i * 1.7) > -0.2 ? 1 : 0.2);
      const cols = [P.yellow, '#FFFFFF', P.gold, '#FFFFFF', P.yellow, '#FFFFFF'];
      L += `<g>${K.lights(232, 601, 440, 601, n, 9, { size: 11, wire: W8, cols, on, cap: '#F4D6DA' })}</g><g>${K.lights(640, 601, 848, 601, n, 9, { size: 11, wire: W8, cols, on: (i) => on(i + 3), cap: '#F4D6DA' })}</g>`;
    }
    // gorro caindo
    const hpr = prog(t, TL.hat, 0.6); if (hpr > 0) {
      const y = -260 + (410 + 260) * eBounce(hpr); const rot = 8 + (1 - hpr) * 40 * Math.cos(hpr * 9) + (t > 5 ? 3 * Math.sin((t - 5) * 2.5) : 0);
      L += K.santaHat(548, y, 128, rot, 'color');
    }
    // letras
    C.creche.forEach((l, i) => { const e = eBack(prog(t, TL.creche + i * 0.06, 0.35)); if (e > 0) L += `<path d="${l.d}" fill="${W8}" transform="translate(${l.cx.toFixed(1)} ${l.cy.toFixed(1)}) scale(${e.toFixed(3)}) translate(${(-l.cx).toFixed(1)} ${(-l.cy).toFixed(1)})"/>`; });
    C.name.forEach((l, i) => { const e = eBack(prog(t, TL.name + i * 0.055, 0.38)); const bob = t > 5.5 ? Math.sin(t * 3 - i * 0.5) * 2.2 : 0; if (e > 0) L += `<path d="${l.d}" fill="${W8}" transform="translate(${l.cx.toFixed(1)} ${(l.cy + (1 - e) * 40 + bob).toFixed(1)}) scale(${e.toFixed(3)}) translate(${(-l.cx).toFixed(1)} ${(-l.cy).toFixed(1)})"/>`; });
    // Feliz Natal (revelação manuscrita)
    const fz = prog(t, TL.feliz, 1.1); if (fz > 0) {
      const id = 'fzc'; L += `<defs><clipPath id="${id}"><rect x="${C.feliz.x0}" y="820" width="${(C.feliz.w * eOut(fz)).toFixed(1)}" height="200"/></clipPath></defs><g clip-path="url(#${id})">${C.feliz.d}</g>`;
      const px = C.feliz.x0 + C.feliz.w * eOut(fz); if (fz < 1) L += K.sparkle(px, 920 + Math.sin(fz * 20) * 25, 20, P.yellow);
    }
    // brilhos piscando
    if (t > TL.feliz) {
      [[205, 470, 18], [880, 455, 22], [250, 405, 11], [838, 395, 12], [168, 700, 14], [915, 720, 16], [330, 1010, 12], [760, 1020, 14]].forEach(([x, y, rr], i) => {
        const a = Math.max(0, Math.sin((t - TL.feliz) * 3 + i * 1.3)); if (a > 0.05) L += K.sparkle(x, y, rr * (0.5 + a), i % 2 ? '#fff' : P.yellow, 0);
      });
    }
    s += `<g transform="translate(${((W - 1080 * sc) / 2).toFixed(1)} ${ty.toFixed(1)}) scale(${(sc * breathe).toFixed(4)}) translate(${(540 * (1 - breathe) / breathe).toFixed(1)} ${(540 * (1 - breathe) / breathe).toFixed(1)})">${L}</g>`;
    // neve no chão
    const hl = eOut(prog(t, 0, 0.8)); s += `<g transform="translate(0 ${((1 - hl) * 260).toFixed(1)})">${K.snowHills(W, H - 190, H, 6)}</g>`;
    // flash inicial
    const fl = 1 - prog(t, 0, 0.35); if (fl > 0) s += `<rect width="${W}" height="${H}" fill="#fff" opacity="${(fl * 0.9).toFixed(2)}"/>`;
    return K.wrapSVG(W, H, s);
  };
})(typeof window !== 'undefined' ? window : globalThis);
