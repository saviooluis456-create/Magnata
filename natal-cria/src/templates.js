/* Catálogo de designs do Kit Natal CRIA · Creche Gilmar Ribeiro
   Cada template: { id, cat, name, w, h, slots[], fields[], variants[], svg(values) , trim } */
(function (G) {
  'use strict';
  const K = G.KIT; const P = K.P; const { T, tag, rr, star, heart, sparkle, snowflake } = K;
  const TPL = []; K.TEMPLATES = TPL;
  K.slug = function (s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''); };
  const add = (t) => {
    t.fields = t.fields || []; t.slots = t.slots || [];
    if (t.up) { const f = t.svg, u = t.up; t.w *= u; t.h *= u; t.svg = (v) => `<g transform="scale(${u})">${f(v)}</g>`; }
    TPL.push(t); return t;
  };
  const def = (t, v, k) => (v && v[k] != null ? v[k] : (t.fields.find(f => f.k === k) || {}).def || '');

  const CATS = {
    logo: '01_Logo_Natalino', lt: '03_Lower_Thirds', frame: '04_Molduras_Stories', grid: '05_Grades_Stories',
    ready: '06_Stories_Prontos', feed: '07_Feed_Carrossel', reels: '08_Capas_Reels', text: '09_Stickers_Textos',
    el: '10_Elementos_Natalinos', hl: '11_Capas_Destaques', tema: '13_Temas_da_Festa', pano: '14_Carrosseis_Panoramicos',
  };
  K.CATS = CATS;
  K.CAT_LABEL = {
    logo: 'Logo natalino', lt: 'Lower thirds (nome)', frame: 'Molduras de story', grid: 'Grades de fotos', ready: 'Stories prontos',
    feed: 'Feed / carrossel', reels: 'Capas de reels', text: 'Stickers de texto', el: 'Elementos natalinos', hl: 'Capas de destaque', tema: 'Temas da festa', pano: 'Carrosséis panorâmicos',
  };

  // ───────── composições reutilizáveis ─────────
  /** Pilha de etiquetas estilo CRIA (igual aos posts da Educação AL), versão natalina */
  function criaStack(cx, cy, o) {
    o = o || {}; const s = o.scale || 1; let out = '';
    const topSize = 62 * s, mainSize = 84 * s;
    const yTop = cy - 92 * s, yMain = cy + 4 * s;
    const mainW = Math.max(K.tagW(o.main || '', { size: mainSize }), 300 * s);
    if (o.top) {
      out += tag(cx, yTop, o.top, { size: topSize, fill: o.topFill || P.purple, upper: false, font: 'memo' });
      const tw = K.tagW(o.top, { size: topSize, upper: false });
      if (o.hat !== false) out += K.santaHat(cx - tw / 2 + 26 * s, yTop - 40 * s, 92 * s, -22);
    }
    if (o.main) out += tag(cx, yMain, o.main, { size: mainSize, fill: o.mainFill || P.orange, maxW: o.maxW });
    let yb = yMain + mainSize * 0.62;
    if (o.body) {
      const bs = 40 * s; const bw = Math.min(Math.max(mainW + 20 * s, 560 * s), 860 * s);
      const lines = K.wrap(o.body, 'f600', bs, bw - 70 * s); const bh = lines.length * bs * 1.18 + 46 * s;
      out += rr(cx - bw / 2, yb, bw, bh + 10 * s, 26 * s, K.shade(P.green, -0.22)) + rr(cx - bw / 2, yb, bw, bh, 26 * s, P.green);
      lines.forEach((l, i) => { out += T(l, { x: cx, cy: yb + 28 * s + bs * 0.45 + i * bs * 1.18, size: bs, font: 'f600', fill: '#fff' }); });
      yb += bh;
    }
    const half = Math.min(mainW, 820 * s) / 2;
    if (o.deco !== false) {
      out += star(cx - half - 30 * s, yTop + 30 * s, 36 * s, P.yellow, -12, true);
      out += heart(cx - half - 22 * s, yMain + 80 * s, 92 * s, P.pink, -14, true);
      out += heart(cx + half + 34 * s, yTop + 40 * s, 54 * s, P.pink, 14, true);
      out += star(cx + half + 40 * s, yb - 20 * s, 48 * s, P.teal, 12, true);
      out += snowflake(cx + half + 8 * s, yMain - 70 * s, 18 * s, '#fff', 4 * s);
    }
    return out;
  }
  K.criaStack = criaStack;

  function footerMark(W, H, col, y) { const h = 54; const w = K.markW(h); return K.mark((W - w) / 2, y || H - 150, h, col || '#fff'); }

  function snowFooter(W, H, y, seed) { return K.snowHills(W, y, H, seed || 4); }

  // ═════════════════════════ 01 LOGO ═════════════════════════
  add({ id: 'logo_natal_colorido', cat: 'logo', name: 'Logo natalino colorido (sem fundo)', w: 1080, h: 1080, trim: true,
    svg: () => K.logo({ xmas: true }) });
  add({ id: 'logo_natal_colorido_feliz_natal', cat: 'logo', name: 'Logo natalino + Feliz Natal (sem fundo)', w: 1080, h: 1080, trim: true,
    svg: () => K.logo({ xmas: true, feliz: true }) });
  add({ id: 'logo_natal_branco', cat: 'logo', name: 'Logo natalino branco (sem fundo)', w: 1080, h: 1080, trim: true,
    svg: () => K.logo({ mode: 'white' }) });
  add({ id: 'logo_natal_branco_feliz_natal', cat: 'logo', name: 'Logo branco + Feliz Natal (sem fundo)', w: 1080, h: 1080, trim: true,
    svg: () => K.logo({ mode: 'white', feliz: true }) });
  add({ id: 'logo_natal_vermelho_mono', cat: 'logo', name: 'Logo natalino vermelho monocromático', w: 1080, h: 1080, trim: true,
    svg: () => K.logo({ mode: 'mono:' + P.xred, feliz: true }) });
  add({ id: 'logo_original_vetor', cat: 'logo', name: 'Logo original redesenhado em vetor', w: 1080, h: 1080, trim: true,
    svg: () => K.logo({ xmas: false }) });
  add({ id: 'logo_post_fundo_vermelho', cat: 'logo', name: 'Post logo: fundo vermelho, design branco', w: 1080, h: 1350,
    svg: () => K.bgFill(1080, 1350, 'red', 21) + K.logoAt(150, 250, 780, { mode: 'white', feliz: true }) + K.snowHills(1080, 1240, 1350, 3) });
  add({ id: 'logo_story_fundo_vermelho', cat: 'logo', name: 'Story logo: fundo vermelho, design branco', w: 1080, h: 1920,
    svg: () => K.bgFill(1080, 1920, 'red', 22) + K.logoAt(110, 520, 860, { mode: 'white', feliz: true }) + K.snowHills(1080, 1720, 1920, 6) });
  add({ id: 'logo_story_fundo_branco', cat: 'logo', name: 'Story logo colorido em fundo de confete', w: 1080, h: 1920,
    svg: () => K.bgFill(1080, 1920, 'white', 23) + `<rect x="90" y="470" width="900" height="980" rx="80" fill="#fff"/>` + K.logoAt(150, 540, 780, { xmas: true, feliz: true }) + K.snowHills(1080, 1730, 1920, 8, P.xred) });
  add({ id: 'selo_natal', cat: 'logo', name: 'Selo redondo "Natal" da creche', w: 1080, h: 1080, trim: true,
    fields: [{ k: 'ano', label: 'Ano', def: 'Natal 2026' }],
    svg: (v) => {
      const ano = v && v.ano != null ? v.ano : 'Natal 2026'; let s = '';
      s += `<circle cx="540" cy="540" r="480" fill="${P.xredD}"/><circle cx="540" cy="528" r="480" fill="${P.xred}"/>`;
      s += `<circle cx="540" cy="528" r="440" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="2 22" stroke-linecap="round"/>`;
      s += `<circle cx="540" cy="528" r="380" fill="#fff"/>`;
      s += K.logoAt(225, 250, 630, { xmas: true });
      s += K.tag(540, 868, ano, { size: 78, fill: P.pine });
      for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; s += star(540 + Math.cos(a) * 412, 528 + Math.sin(a) * 412, 10, P.gold, i * 9); }
      return s;
    } });
  add({ id: 'marca_dagua_branca', cat: 'logo', name: 'Marca d’água compacta branca', w: 1080, h: 200, trim: true,
    svg: () => K.mark(40, 40, 110, '#fff') });
  add({ id: 'marca_dagua_vermelha', cat: 'logo', name: 'Marca d’água compacta vermelha', w: 1080, h: 200, trim: true,
    svg: () => K.mark(40, 40, 110, P.xred) });

  // ═════════════════════════ 03 LOWER THIRDS ═════════════════════════
  const ROLES = ['', 'Professora', 'Professor', 'Diretora', 'Vice-diretora', 'Coordenadora', 'Mãe', 'Pai', 'Família', 'Equipe CRIA', 'Equipe da creche'];
  const ltVariants = ROLES.map(r => ({ suffix: r ? K.slug(r) : 'sem_funcao', values: { role: r, name: '' } }))
    .concat([{ suffix: 'prefeita_fatima_rezende', values: { role: 'Prefeita', name: 'Fátima Rezende' } }, { suffix: 'secretaria_elizaneide', values: { role: 'Secretária', name: 'Elizaneide' } }]);
  K.LT_PRESETS = [{ label: 'Prefeita Fátima Rezende', role: 'Prefeita', name: 'Fátima Rezende' }, { label: 'Secretária Elizaneide', role: 'Secretária', name: 'Elizaneide' }, { label: 'Equipe da creche', role: 'Equipe da creche', name: '' }];
  const ltFields = [{ k: 'name', label: 'Nome (opcional, pode digitar no Instagram)', def: '' }, { k: 'role', label: 'Função', def: 'Professora' }];
  function nameText(t, v, box) { return T(v && v.name || '', { x: box.align === 'start' ? box.x : box.x + box.w / 2, cy: box.y + box.h / 2, size: box.size, font: box.font, fill: box.color, anchor: box.align || 'middle', maxW: box.w, upper: box.upper }); }

  const LT = [
    { id: 'lt01_etiquetas_cria', name: 'Etiquetas CRIA', box: { x: 150, y: 1452, w: 780, h: 118, size: 92, font: 'memo', color: '#fff', upper: true },
      draw: (v) => {
        let s = rr(120, 1452 + 13, 840, 118, 28, K.shade(P.orange, -0.28)) + rr(120, 1452, 840, 118, 28, P.orange);
        if (v.role) { s += tag(130 + K.tagW(v.role, { size: 58 }) / 2, 1398, v.role, { size: 58, fill: P.purple, rot: -3 }); s += K.santaHat(150, 1352, 70, -24); }
        s += star(118, 1470, 34, P.yellow, -14, true) + heart(968, 1460, 64, P.pink, 14, true) + star(958, 1590, 26, P.teal, 10, true) + snowflake(910, 1392, 18, '#fff', 4);
        return s;
      } },
    { id: 'lt02_fita_vermelha', name: 'Fita vermelha com laço', box: { x: 230, y: 1440, w: 640, h: 126, size: 70, font: 'f600', color: '#fff' },
      draw: (v) => {
        let s = '';
        s += `<path d="M96 1470H190V1590H96L130 1530Z" fill="${P.xredD}"/><path d="M984 1470H890V1590H984L950 1530Z" fill="${P.xredD}"/>`;
        s += `<path d="M190 1574L230 1600V1560Z" fill="#5E0614"/><path d="M890 1574L850 1600V1560Z" fill="#5E0614"/>`;
        s += rr(170, 1430, 740, 140, 18, P.xred) + `<path d="M180 1448H900M180 1552H900" stroke="${P.gold}" stroke-width="4" stroke-dasharray="1 12" stroke-linecap="round"/>`;
        s += K.bow(196, 1444, 88, P.gold);
        if (v.role) s += tag(540, 1404, v.role, { size: 48, fill: P.gold, color: P.xredD, font: 'f600', upper: false, padX: 28, h: 62 });
        s += K.sparkle(930, 1412, 20, P.gold) + K.sparkle(150, 1612, 14, '#fff');
        return s;
      } },
    { id: 'lt03_neve', name: 'Neve branca', box: { x: 300, y: 1450, w: 600, h: 120, size: 66, font: 'f600', color: P.ink, align: 'start' },
      draw: (v) => {
        let s = rr(120, 1452 + 10, 840, 128, 64, '#C9D6E6') + rr(120, 1452, 840, 128, 64, '#fff');
        s += K.snowCap(150, 1452, 780, 22, 4);
        s += `<circle cx="196" cy="1516" r="70" fill="${P.xred}"/>` + K.santaHat(196, 1530, 118, -10);
        s += K.sparkle(196, 1500, 0, '#fff');
        if (v.role) s += tag(300 + K.tagW(v.role, { size: 46, font: 'f600', upper: false, padX: 24 }) / 2, 1408, v.role, { size: 46, fill: P.pine, font: 'f600', upper: false, padX: 24, h: 60 });
        s += snowflake(990, 1430, 26, '#fff', 6) + snowflake(1020, 1500, 14, '#fff', 4);
        return s;
      } },
    { id: 'lt04_luzinhas', name: 'Luzinhas de Natal', box: { x: 160, y: 1514, w: 760, h: 96, size: 72, font: 'f600', color: '#fff' },
      draw: (v) => {
        let s = rr(110, 1430 + 12, 860, 196, 32, P.pineD) + rr(110, 1430, 860, 196, 32, P.pine);
        s += rr(126, 1446, 828, 164, 22, 'none', ` stroke="${P.gold}" stroke-width="3" opacity="0.7"`);
        s += K.lights(100, 1426, 980, 1426, 14, 14, { size: 17, wire: '#21352A' });
        if (v.role) s += T(v.role, { x: 540, cy: 1494, size: 38, font: 'f600', fill: P.gold, upper: true, ls: 0.12 });
        return s;
      } },
    { id: 'lt05_presente', name: 'Presente azul', box: { x: 330, y: 1462, w: 580, h: 112, size: 70, font: 'f600', color: '#fff', align: 'start' },
      draw: (v) => {
        let s = rr(220, 1452 + 12, 760, 128, 30, K.shade(P.blue, -0.3)) + rr(220, 1452, 760, 128, 30, P.blue);
        s += K.gift(96, 1400, 190, P.xred, P.gold);
        if (v.role) s += tag(330 + K.tagW(v.role, { size: 52 }) / 2, 1408, v.role, { size: 52, fill: P.red });
        s += star(960, 1446, 26, P.yellow, 12, true) + K.sparkle(1000, 1600, 16, '#fff');
        return s;
      } },
    { id: 'lt06_bengala_doce', name: 'Bengala doce (listras)', box: { x: 230, y: 1462, w: 660, h: 112, size: 70, font: 'f600', color: P.xred },
      draw: (v) => {
        const id = 'st' + Math.random().toString(36).slice(2, 7);
        let s = `<defs><pattern id="${id}" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="44" height="44" fill="#fff"/><rect width="22" height="44" fill="${P.xred}"/></pattern></defs>`;
        s += rr(120, 1430 + 12, 840, 168, 40, P.xredD) + rr(120, 1430, 840, 168, 40, `url(#${id})`) + rr(140, 1450, 800, 128, 26, '#fff');
        s += K.candyCane(70, 1380, 200, -12);
        if (v.role) s += tag(540, 1424, v.role, { size: 50, fill: P.pine, h: 62 });
        s += K.holly(940, 1440, 70);
        return s;
      } },
    { id: 'lt07_vidro_logo', name: 'Vidro com logo', box: { x: 330, y: 1470, w: 600, h: 110, size: 66, font: 'f600', color: P.ink, align: 'start' },
      draw: (v) => {
        let s = rr(110, 1440, 860, 168, 40, '#fff', ' opacity="0.9"');
        s += rr(130, 1460, 180, 128, 28, P.cream) + K.logoAt(140, 1474, 160, { xmas: true });
        s += `<path d="M330 1462V1586" stroke="#E7E2EE" stroke-width="3"/>`;
        if (v.role) s += tag(350 + K.tagW(v.role, { size: 40, font: 'f600', upper: false, padX: 20 }) / 2, 1440, v.role, { size: 40, fill: P.xred, font: 'f600', upper: false, padX: 20, h: 54, ledge: false });
        s += rr(110, 1600, 860, 8, 4, P.xred) + rr(110, 1600, 215, 8, 4, P.blue) + rr(325, 1600, 215, 8, 0, P.orange) + rr(540, 1600, 215, 8, 0, P.green);
        return s;
      } },
    { id: 'lt08_gorro_vermelho', name: 'Gorro do Papai Noel', box: { x: 210, y: 1462, w: 660, h: 112, size: 72, font: 'memo', color: '#fff', upper: true },
      draw: (v) => {
        let s = rr(130, 1452 + 12, 820, 128, 64, P.xredD) + rr(130, 1452, 820, 128, 64, P.xred);
        s += `<path d="M200 1462H880" stroke="#fff" stroke-width="3" opacity="0.35" stroke-dasharray="2 14" stroke-linecap="round"/>`;
        s += K.santaHat(214, 1458, 210, -18);
        if (v.role) s += tag(540, 1612, v.role, { size: 50, fill: '#fff', color: P.xred });
        s += K.holly(930, 1460, 80) + K.sparkle(990, 1400, 18, P.gold);
        return s;
      } },
    { id: 'lt09_cartao_creme', name: 'Cartão creme com estrelas', box: { x: 160, y: 1470, w: 760, h: 110, size: 68, font: 'script', color: P.xred },
      draw: (v) => {
        let s = rr(120, 1430 + 12, 840, 170, 36, '#E6D7C2') + rr(120, 1430, 840, 170, 36, P.cream);
        s += rr(136, 1446, 808, 138, 26, 'none', ` stroke="${P.xred}" stroke-width="3" stroke-dasharray="14 10"`);
        if (v.role) s += tag(540, 1424, v.role, { size: 52, fill: P.green });
        s += star(120, 1440, 32, P.gold, -10, true) + star(965, 1590, 28, P.gold, 14, true) + K.ornament(980, 1430, 34, P.blue, { string: 40 });
        return s;
      } },
    { id: 'lt10_minimal_tag', name: 'Minimal (só a função)', box: { x: 120, y: 1466, w: 700, h: 100, size: 64, font: 'f600', color: '#fff', align: 'start' },
      draw: (v) => {
        let s = rr(110, 1572, 520, 10, 5, P.xred) + rr(110, 1572, 130, 10, 5, P.blue) + rr(240, 1572, 130, 10, 0, P.orange) + rr(370, 1572, 130, 10, 0, P.green);
        if (v.role) s += tag(126 + K.tagW(v.role, { size: 44, font: 'f600', padX: 22 }) / 2, 1416, v.role, { size: 44, fill: P.xred, font: 'f600', padX: 22, h: 58, ledge: false });
        s += K.sparkle(96, 1386, 18, P.gold);
        return s;
      } },
  ];
  LT.forEach(L => add({
    id: L.id, cat: 'lt', name: 'Lower third · ' + L.name, w: 1080, h: 1920, trim: true, overlay: true,
    fields: ltFields, variants: ltVariants, nameBox: L.box,
    svg: (v) => { v = Object.assign({ role: 'Professora', name: '' }, v || {}); return L.draw(v) + nameText(null, v, L.box); },
  }));

  // ═════════════════════════ 04 MOLDURAS STORIES ═════════════════════════
  const TITLES = ['Festa de Natal', 'Decoração', 'Bastidores', 'Momentos especiais', 'Nossa família CRIA', 'Chegou o Papai Noel!', 'Apresentações', ''];
  const titleVariants = TITLES.map(t => ({ suffix: t ? K.slug(t) : 'sem_titulo', values: { title: t } }));
  const titleField = (d) => [{ k: 'title', label: 'Título', def: d || 'Festa de Natal' }];

  add({ id: 'mold01_polaroid', cat: 'frame', name: 'Polaroid na neve', w: 1080, h: 1920, slots: [{ x: 150, y: 470, w: 780, h: 900, rot: -3 }],
    fields: titleField(), variants: titleVariants,
    svg: (v) => {
      const t = def(TPL.find(x => x.id === 'mold01_polaroid'), v, 'title');
      const hole = new String(K.rrPath(150, 470, 780, 900, 6)); hole.tr = 'rotate(-3 540 920)';
      let s = K.withHoles(1080, 1920, [hole], K.bgFill(1080, 1920, 'red', 31) + `<g transform="rotate(-3 540 920)">${rr(110, 430, 860, 1100, 18, 'rgba(0,0,0,0.25)', ' transform="translate(10 16)"')}${rr(110, 430, 860, 1100, 18, '#fff')}</g>`);
      s += `<g transform="rotate(-3 540 920)">${T('Creche Gilmar Ribeiro', { x: 540, cy: 1450, size: 50, font: 'script', fill: P.xred })}</g>`;
      s += `<g transform="rotate(-38 210 470)">${rr(140, 440, 150, 52, 6, 'rgba(255,248,238,0.92)')}</g><g transform="rotate(32 880 470)">${rr(800, 440, 150, 52, 6, 'rgba(255,248,238,0.92)')}</g>`;
      s += K.snowHills(1080, 1660, 1920, 12) + footerMark(1080, 1920, P.xred, 1780);
      if (t) s += criaStack(540, 300, { main: t, top: 'Creche Gilmar Ribeiro', deco: true });
      s += K.tree(110, 1700, 230, { seed: 3 }) + K.gift(880, 1600, 120, P.blue, P.yellow);
      return s;
    } });

  add({ id: 'mold02_arco_guirlanda', cat: 'frame', name: 'Arco com guirlanda', w: 1080, h: 1920, slots: [{ x: 120, y: 300, w: 840, h: 1180, shape: 'arch' }],
    fields: titleField('Momentos especiais'), variants: titleVariants,
    svg: (v) => {
      const t = v && v.title != null ? v.title : 'Momentos especiais'; const hole = K.archPath(120, 300, 840, 1180);
      let s = K.withHoles(1080, 1920, [hole], K.bgFill(1080, 1920, 'cream', 41));
      s += `<path d="${hole}" fill="none" stroke="#fff" stroke-width="22"/>`;
      const pts = []; for (let a = 180; a <= 360; a += 6) { const r = 430; pts.push([540 + Math.cos(a * Math.PI / 180) * r, 720 + Math.sin(a * Math.PI / 180) * r]); }
      s += K.garland([[110, 1050], [110, 720], ...pts, [970, 720], [970, 1050]], { th: 40, seed: 4 });
      s += K.bow(540, 290, 120, P.xred) + K.bow(110, 1060, 70, P.xred) + K.bow(970, 1060, 70, P.xred);
      if (t) s += criaStack(540, 1620, { main: t, top: 'Creche Gilmar Ribeiro' });
      s += footerMark(1080, 1920, P.xred, 1790);
      return s;
    } });

  add({ id: 'mold03_tela_cheia_rodape', cat: 'frame', name: 'Tela cheia + rodapé natalino', w: 1080, h: 1920, slots: [{ x: 0, y: 0, w: 1080, h: 1560 }],
    fields: titleField(), variants: titleVariants,
    svg: (v) => {
      const t = v && v.title != null ? v.title : 'Festa de Natal';
      const band = 'M0 1500Q270 1440 540 1500T1080 1500V1920H0Z';
      let s = `<clipPath id="bandc"><path d="${band}"/></clipPath><g clip-path="url(#bandc)">${K.bgFill(1080, 1920, 'red', 51)}</g>`;
      s += `<path d="M0 1500Q270 1440 540 1500T1080 1500" stroke="#fff" stroke-width="14" fill="none"/>`;
      s += K.lights(-20, 40, 1100, 40, 16, 40, { size: 22, wire: '#2A2F3A' });
      if (t) s += T(t, { x: 540, cy: 1640, size: 120, font: 'memo', fill: '#fff', upper: true, maxW: 900, ls: 0.02 });
      s += footerMark(1080, 1920, '#fff', 1740) + star(110, 1560, 30, P.yellow, 0, true) + star(975, 1580, 24, P.gold, 0, true);
      return s;
    } });

  add({ id: 'mold04_bola_de_natal', cat: 'frame', name: 'Bola de Natal gigante', w: 1080, h: 1920, slots: [{ x: 120, y: 520, w: 840, h: 840, shape: 'circle' }],
    fields: titleField('Feliz Natal'), variants: [{ suffix: 'feliz_natal', values: { title: 'Feliz Natal' } }, ...titleVariants],
    svg: (v) => {
      const t = v && v.title != null ? v.title : 'Feliz Natal';
      let s = K.withHoles(1080, 1920, [K.circPath(540, 940, 420)], K.bgFill(1080, 1920, 'night', 61) + K.snowHills(1080, 1700, 1920, 9));
      s += `<path d="M540 0V470" stroke="${P.gold}" stroke-width="10"/>`;
      s += `<circle cx="540" cy="940" r="428" fill="none" stroke="${P.gold}" stroke-width="22"/><circle cx="540" cy="940" r="410" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 18" stroke-linecap="round"/>`;
      s += rr(450, 470, 180, 80, 14, P.gold) + rr(450, 530, 180, 18, 4, P.goldD) + `<circle cx="540" cy="462" r="28" fill="none" stroke="${P.goldD}" stroke-width="10"/>`;
      s += K.bow(540, 456, 120, P.xred) + K.holly(410, 520, 90) + K.holly(680, 520, 90);
      if (t) s += T(t, { x: 540, cy: 1490, size: 150, font: 'script', fill: '#fff', maxW: 900 });
      s += footerMark(1080, 1920, P.night, 1790) + K.pattern(1080, 380, 'sparkles', 4, '#FFE9A8', 0.8);
      return s;
    } });

  add({ id: 'mold05_presente', cat: 'frame', name: 'Embrulho de presente', w: 1080, h: 1920, slots: [{ x: 110, y: 360, w: 860, h: 1140, r: 36 }],
    fields: titleField(), variants: titleVariants,
    svg: (v) => {
      const t = v && v.title != null ? v.title : 'Festa de Natal';
      let s = K.withHoles(1080, 1920, [K.rrPath(110, 360, 860, 1140, 36)], K.bgFill(1080, 1920, 'green', 71));
      s += `<rect x="110" y="360" width="860" height="1140" rx="36" fill="none" stroke="#fff" stroke-width="16"/>`;
      s += `<path d="M260 352V1508M102 560H978" stroke="${P.xred}" stroke-width="56"/><path d="M260 352V1508M102 560H978" stroke="${P.gold}" stroke-width="6" stroke-dasharray="1 16" stroke-linecap="round"/>`;
      s += K.bow(260, 548, 260, P.xred);
      if (t) s += criaStack(540, 1640, { main: t, top: 'Creche Gilmar Ribeiro', mainFill: P.xred });
      s += footerMark(1080, 1920, '#fff', 1800) + K.pattern(1080, 300, 'stars', 8, P.gold, 0.6);
      return s;
    } });

  add({ id: 'mold06_ao_vivo', cat: 'frame', name: 'Ao vivo da festa (listras de bengala)', w: 1080, h: 1920, slots: [{ x: 44, y: 44, w: 992, h: 1832, r: 48 }],
    fields: [{ k: 'title', label: 'Selo', def: 'Ao vivo da festa' }], variants: [{ suffix: 'ao_vivo', values: { title: 'Ao vivo da festa' } }, { suffix: 'agora', values: { title: 'Agora na festa' } }, { suffix: 'acontecendo', values: { title: 'Acontecendo agora' } }],
    svg: (v) => {
      const t = v && v.title != null ? v.title : 'Ao vivo da festa';
      let s = `<defs><pattern id="cane" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="60" height="60" fill="#fff"/><rect width="30" height="60" fill="${P.xred}"/></pattern></defs>`;
      s += K.withHoles(1080, 1920, [K.rrPath(44, 44, 992, 1832, 48)], `<rect width="1080" height="1920" fill="url(#cane)"/>`);
      s += `<rect x="44" y="44" width="992" height="1832" rx="48" fill="none" stroke="#fff" stroke-width="10"/>`;
      const tw = K.tagW(t, { size: 60 });
      s += tag(110 + tw / 2 + 40, 250, t, { size: 60, fill: P.xred, padX: 70 });
      s += `<circle cx="${110 + 52}" cy="250" r="14" fill="#fff"/><circle cx="${110 + 52}" cy="250" r="24" fill="none" stroke="#fff" stroke-width="4" opacity="0.6"/>`;
      s += K.santaHat(128, 210, 90, -22) + K.mark(110, 1720, 56, '#fff');
      return s;
    } });

  add({ id: 'mold07_estrelas_cria', cat: 'frame', name: 'Cartão CRIA com estrelas', w: 1080, h: 1920, slots: [{ x: 90, y: 330, w: 900, h: 1100, r: 60 }],
    fields: titleField('Decoração'), variants: titleVariants,
    svg: (v) => {
      const t = v && v.title != null ? v.title : 'Decoração';
      let s = K.withHoles(1080, 1920, [K.rrPath(90, 330, 900, 1100, 60)], K.bgFill(1080, 1920, P.blue, 81) + K.pattern(1080, 1920, 'snowflakes', 81, '#fff', 0.14) + K.snowHills(1080, 1720, 1920, 14));
      s += `<rect x="90" y="330" width="900" height="1100" rx="60" fill="none" stroke="#fff" stroke-width="14"/>`;
      s += star(110, 350, 70, P.yellow, -12, true) + heart(980, 340, 120, P.pink, 14, true) + star(990, 1420, 56, P.teal, 10, true) + K.ornament(120, 1400, 60, P.red, { string: 0 });
      if (t) s += criaStack(540, 1570, { main: t, top: 'Creche Gilmar Ribeiro', mainFill: P.orange, deco: false });
      s += footerMark(1080, 1920, P.blue, 1810) + K.lights(-30, 70, 1110, 70, 16, 34, { size: 20 });
      return s;
    } });

  add({ id: 'mold08_janela_neve', cat: 'frame', name: 'Janela com neve', w: 1080, h: 1920, slots: [{ x: 130, y: 420, w: 820, h: 1000, r: 24 }],
    fields: titleField('Nossos pequenos'), variants: [{ suffix: 'nossos_pequenos', values: { title: 'Nossos pequenos' } }, ...titleVariants],
    svg: (v) => {
      const t = v && v.title != null ? v.title : 'Nossos pequenos';
      let s = K.withHoles(1080, 1920, [K.rrPath(130, 420, 820, 1000, 24)], K.bgFill(1080, 1920, 'red', 91));
      s += rr(100, 390, 880, 1060, 40, 'none', ` stroke="${P.brown}" stroke-width="34"`) + rr(100, 390, 880, 1060, 40, 'none', ` stroke="#A9734F" stroke-width="12"`);
      s += K.snowCap(80, 380, 920, 44, 7) + K.snowCap(90, 1440, 900, 30, 9);
      s += K.garland([[80, 380], [1000, 380]], { th: 34 }) + K.bow(540, 380, 110, P.gold);
      if (t) s += criaStack(540, 1640, { main: t, top: 'Creche Gilmar Ribeiro', mainFill: P.green });
      s += K.lights(-20, 40, 1100, 40, 14, 40, { size: 22, wire: '#5A0A15' });
      return s;
    } });

  // ═════════════════════════ 05 GRADES ═════════════════════════
  function fitSlots(slots, B) {
    const x0 = Math.min(...slots.map(s => s.x)), y0 = Math.min(...slots.map(s => s.y)), x1 = Math.max(...slots.map(s => s.x + s.w)), y1 = Math.max(...slots.map(s => s.y + s.h));
    const sx = B.w / (x1 - x0), sy = B.h / (y1 - y0);
    return slots.map(s => {
      if (s.shape === 'circle') { const k = Math.min(sx, sy); const cx = B.x + (s.x + s.w / 2 - x0) * sx, cy = B.y + (s.y + s.h / 2 - y0) * sy; const w = s.w * k; return Object.assign({}, s, { x: Math.round(cx - w / 2), y: Math.round(cy - w / 2), w: Math.round(w), h: Math.round(w) }); }
      return Object.assign({}, s, { x: Math.round(B.x + (s.x - x0) * sx), y: Math.round(B.y + (s.y - y0) * sy), w: Math.round(s.w * sx), h: Math.round(s.h * sy) });
    });
  }
  function gridT(id, name, slots, bg, opts) {
    opts = opts || {};
    if (!opts.noFit) slots = fitSlots(slots, opts.polaroid ? { x: 80, y: 370, w: 920, h: 1250 } : { x: 30, y: 336, w: 1020, h: 1540 });
    add({ id, cat: 'grid', name, w: 1080, h: 1920, slots, fields: [{ k: 'title', label: 'Título', def: opts.title || 'Festa de Natal' }],
      variants: [{ suffix: 'com_titulo', values: { title: opts.title || 'Festa de Natal' } }, { suffix: 'sem_titulo', values: { title: '' } }],
      svg: (v) => {
        const t = v && v.title != null ? v.title : (opts.title || 'Festa de Natal');
        const holes = slots.map(sl => { const p = sl.shape === 'circle' ? K.circPath(sl.x + sl.w / 2, sl.y + sl.h / 2, sl.w / 2) : K.rrPath(sl.x, sl.y, sl.w, sl.h, sl.r || 0); const h = new String(p); if (sl.rot) h.tr = `rotate(${sl.rot} ${sl.x + sl.w / 2} ${sl.y + sl.h / 2})`; return h; });
        let s = '';
        if (opts.polaroid) {
          s += K.bgFill(1080, 1920, bg, 100 + slots.length);
          slots.forEach(sl => { const cx = sl.x + sl.w / 2, cy = sl.y + sl.h / 2; s += `<g transform="rotate(${sl.rot || 0} ${cx} ${cy})">${rr(sl.x - 26 + 8, sl.y - 26 + 12, sl.w + 52, sl.h + 120, 10, 'rgba(0,0,0,0.22)')}${rr(sl.x - 26, sl.y - 26, sl.w + 52, sl.h + 120, 10, '#fff')}</g>`; });
          s = K.withHoles(1080, 1920, holes, s);
          slots.forEach((sl, i) => { const cx = sl.x + sl.w / 2; s += `<g transform="rotate(${sl.rot || 0} ${cx} ${sl.y + sl.h / 2})">${rr(cx - 60, sl.y - 50, 120, 44, 4, ['rgba(245,158,31,0.85)', 'rgba(35,137,211,0.8)', 'rgba(93,184,58,0.85)', 'rgba(232,51,111,0.8)'][i % 4])}</g>`; });
        } else {
          s += K.withHoles(1080, 1920, holes, K.bgFill(1080, 1920, bg, 100 + slots.length) + (opts.hills !== false ? K.snowHills(1080, 1760, 1920, 20) : ''));
          slots.forEach(sl => { s += sl.shape === 'circle' ? `<circle cx="${sl.x + sl.w / 2}" cy="${sl.y + sl.h / 2}" r="${sl.w / 2}" fill="none" stroke="#fff" stroke-width="12"/>` : rr(sl.x, sl.y, sl.w, sl.h, sl.r || 0, 'none', ` stroke="#fff" stroke-width="12"${sl.rot ? ` transform="rotate(${sl.rot} ${sl.x + sl.w / 2} ${sl.y + sl.h / 2})"` : ''}`); });
        }
        if (opts.lights) s += K.lights(-20, 40, 1100, 40, 16, 34, { size: 20 });
        if (t) s += criaStack(540, opts.titleY || 262, { main: t, top: opts.top === false ? null : 'Creche Gilmar Ribeiro', scale: 0.85, mainFill: opts.mainFill });
        if (opts.polaroid) s += footerMark(1080, 1920, opts.markCol || '#fff', 1810);
        if (opts.deco) s += opts.deco(slots);
        return s;
      } });
  }
  gridT('grade01_duas_verticais', 'Grade 2 fotos (empilhadas)', [{ x: 70, y: 380, w: 940, h: 640, r: 36 }, { x: 70, y: 1060, w: 940, h: 640, r: 36 }], 'red', { hills: false, markCol: '#fff' });
  gridT('grade02_duas_lado_a_lado', 'Grade 2 fotos (lado a lado)', [{ x: 60, y: 420, w: 470, h: 1240, r: 32 }, { x: 550, y: 420, w: 470, h: 1240, r: 32 }], 'green', { hills: false });
  gridT('grade03_tres_mosaico', 'Grade 3 fotos (1 grande + 2)', [{ x: 60, y: 400, w: 960, h: 760, r: 34 }, { x: 60, y: 1180, w: 470, h: 520, r: 34 }, { x: 550, y: 1180, w: 470, h: 520, r: 34 }], 'night', { hills: false });
  gridT('grade04_quatro_2x2', 'Grade 4 fotos (2×2)', [{ x: 60, y: 400, w: 470, h: 640, r: 30 }, { x: 550, y: 400, w: 470, h: 640, r: 30 }, { x: 60, y: 1060, w: 470, h: 640, r: 30 }, { x: 550, y: 1060, w: 470, h: 640, r: 30 }], 'red', { hills: false });
  gridT('grade05_quatro_polaroids', 'Grade 4 polaroids espalhadas', [{ x: 110, y: 440, w: 400, h: 440, rot: -6 }, { x: 590, y: 480, w: 400, h: 440, rot: 5 }, { x: 100, y: 1080, w: 400, h: 440, rot: 4 }, { x: 590, y: 1110, w: 400, h: 440, rot: -5 }], 'cream', { polaroid: true, markCol: P.xred });
  gridT('grade06_seis_2x3', 'Grade 6 fotos (2×3)', [0, 1, 2].flatMap(r => [0, 1].map(c => ({ x: 60 + c * 490, y: 390 + r * 446, w: 470, h: 426, r: 26 }))), 'green', { hills: false });
  gridT('grade07_nove_3x3', 'Grade 9 fotos (3×3)', [0, 1, 2].flatMap(r => [0, 1, 2].map(c => ({ x: 50 + c * 333, y: 440 + r * 420, w: 313, h: 400, r: 22 }))), 'red', { hills: false });
  gridT('grade08_tres_tiras', 'Grade 3 tiras (cinema)', [0, 1, 2].map(r => ({ x: 70, y: 390 + r * 440, w: 940, h: 420, r: 28 })), 'night', { hills: false });
  gridT('grade09_circulos', 'Grade 3 bolas de Natal', [{ x: 170, y: 400, w: 740, h: 740, shape: 'circle' }, { x: 28, y: 1190, w: 506, h: 506, shape: 'circle' }, { x: 546, y: 1190, w: 506, h: 506, shape: 'circle' }], 'night', { noFit: true,
    deco: (sl) => sl.map(q => [q.x + q.w / 2, q.y]).map(([x, y]) => rr(x - 40, y - 26, 80, 40, 8, P.gold) + K.bow(x, y - 30, 70, P.xred)).join('') });

  // grades tela cheia (fotos de borda a borda, divisórias finas)
  function gridFull(id, name, cells, opts) {
    opts = opts || {}; const g = 14, U = 12; const W = 1080, H = 1920;
    const slots = cells.map(([c, r, cw, rh]) => {
      const x = c / U * W, y = r / U * H, w = cw / U * W, h = rh / U * H;
      const l = c === 0 ? 0 : g / 2, t = r === 0 ? 0 : g / 2, rgt = c + cw >= U ? 0 : g / 2, b = r + rh >= U ? 0 : g / 2;
      return { x: Math.round(x + l), y: Math.round(y + t), w: Math.round(w - l - rgt), h: Math.round(h - t - b) };
    });
    const bg = opts.bg || 'red';
    add({ id, cat: 'grid', name, w: W, h: H, slots, fields: [{ k: 'title', label: 'Título', def: opts.title || 'Festa de Natal' }],
      variants: [{ suffix: 'com_titulo', values: { title: opts.title || 'Festa de Natal' } }, { suffix: 'sem_titulo', values: { title: '' } }],
      svg: (v) => {
        const t = v && v.title != null ? v.title : (opts.title || 'Festa de Natal');
        let s = K.withHoles(W, H, slots.map(q => K.rrPath(q.x, q.y, q.w, q.h, 0)), K.bgFill(W, H, bg, 700 + cells.length));
        // estrelinhas nos cruzamentos das divisórias
        const pts = new Set(); slots.forEach(q => [[q.x, q.y], [q.x + q.w, q.y], [q.x, q.y + q.h], [q.x + q.w, q.y + q.h]].forEach(([x, y]) => { if (x > 20 && x < W - 20 && y > 20 && y < H - 20) pts.add(Math.round(x / 10) * 10 + ',' + Math.round(y / 10) * 10); }));
        [...pts].forEach((p, i) => { const [x, y] = p.split(',').map(Number); s += star(x, y, 15, [P.yellow, '#fff', P.gold][i % 3], i * 17); });
        if (opts.lights !== false) s += K.lights(-20, 18, W + 20, 18, 16, 26, { size: 18, wire: '#2A2F3A' });
        if (t) { const tw = K.tagW(t, { size: 74 }); s += tag(540, 262, t, { size: 74, fill: opts.mainFill || P.xred, border: 9 }) + K.santaHat(540 - tw / 2 + 24, 222, 92, -22); }
        return s;
      } });
  }
  gridFull('grade11_cheia_2_empilhadas', 'Tela cheia · 2 fotos empilhadas', [[0, 0, 12, 6], [0, 6, 12, 6]]);
  gridFull('grade12_cheia_2_lado_a_lado', 'Tela cheia · 2 fotos lado a lado', [[0, 0, 6, 12], [6, 0, 6, 12]], { bg: 'green' });
  gridFull('grade13_cheia_1_grande_2', 'Tela cheia · 1 grande + 2', [[0, 0, 12, 7], [0, 7, 6, 5], [6, 7, 6, 5]], { bg: 'night' });
  gridFull('grade14_cheia_2_e_1_grande', 'Tela cheia · 2 + 1 grande', [[0, 0, 6, 5], [6, 0, 6, 5], [0, 5, 12, 7]]);
  gridFull('grade15_cheia_2x2', 'Tela cheia · 4 fotos (2×2)', [[0, 0, 6, 6], [6, 0, 6, 6], [0, 6, 6, 6], [6, 6, 6, 6]], { bg: 'green' });
  gridFull('grade16_cheia_3_faixas', 'Tela cheia · 3 faixas', [[0, 0, 12, 4], [0, 4, 12, 4], [0, 8, 12, 4]], { bg: 'night' });
  gridFull('grade17_cheia_3_colunas', 'Tela cheia · 3 colunas', [[0, 0, 4, 12], [4, 0, 4, 12], [8, 0, 4, 12]]);
  gridFull('grade18_cheia_1_alta_2', 'Tela cheia · 1 alta + 2', [[0, 0, 7, 12], [7, 0, 5, 6], [7, 6, 5, 6]], { bg: 'green' });
  gridFull('grade19_cheia_2x3', 'Tela cheia · 6 fotos (2×3)', [0, 1, 2].flatMap(r => [[0, r * 4, 6, 4], [6, r * 4, 6, 4]]), { bg: 'night' });
  gridFull('grade20_cheia_1_grande_4', 'Tela cheia · 1 grande + 4', [[0, 0, 12, 6], [0, 6, 6, 3], [6, 6, 6, 3], [0, 9, 6, 3], [6, 9, 6, 3]]);
  gridFull('grade21_cheia_4_faixas', 'Tela cheia · 4 faixas', [0, 1, 2, 3].map(r => [0, r * 3, 12, 3]), { bg: 'green' });
  gridFull('grade22_cheia_3x3', 'Tela cheia · 9 fotos (3×3)', [0, 1, 2].flatMap(r => [0, 1, 2].map(c => [c * 4, r * 4, 4, 4])), { bg: 'night' });
  gridFull('grade23_cheia_mosaico_5', 'Tela cheia · mosaico 5 fotos', [[0, 0, 8, 7], [8, 0, 4, 3.5], [8, 3.5, 4, 3.5], [0, 7, 4, 5], [4, 7, 8, 5]]);
  gridFull('grade24_cheia_2x4', 'Tela cheia · 8 fotos (2×4)', [0, 1, 2, 3].flatMap(r => [[0, r * 3, 6, 3], [6, r * 3, 6, 3]]), { bg: 'green' });
  gridT('grade10_cinco_mosaico', 'Grade 5 fotos (mosaico)', [{ x: 60, y: 390, w: 620, h: 620, r: 30 }, { x: 700, y: 390, w: 320, h: 300, r: 26 }, { x: 700, y: 710, w: 320, h: 300, r: 26 }, { x: 60, y: 1030, w: 470, h: 660, r: 30 }, { x: 550, y: 1030, w: 470, h: 660, r: 30 }], 'cream', { hills: false, markCol: P.xred, mainFill: P.xred });

  // ═════════════════════════ 13 TEMAS DA FESTA ═════════════════════════
  const IC = {};
  IC.cake = (cx, cy, s) => {
    const drips = (x, y, w, n, seed) => { const r = K.rng(seed); let d = `M${x - 3} ${y}H${x + w + 3}V${y + 10}`; const st = w / n; for (let i = n - 1; i >= 0; i--) { const xa = x + i * st; const dl = 10 + r() * 20; d += `L${xa + st * 0.85} ${y + 10}V${y + 10 + dl}a${st * 0.18} ${st * 0.18} 0 0 1 ${-st * 0.36} 0V${y + 10}L${xa} ${y + 10}`; } return d + 'Z'; };
    let g = `<ellipse cx="0" cy="74" rx="112" ry="18" fill="#D5DCE8"/><ellipse cx="0" cy="68" rx="104" ry="13" fill="#fff"/>`;
    g += rr(-88, -6, 176, 76, 16, '#6E3F26') + rr(-88, 26, 176, 10, 0, '#FFE2BD') + `<path d="${drips(-88, -8, 176, 8, 3)}" fill="#fff"/>`;
    g += rr(-58, -70, 116, 62, 14, '#6E3F26') + rr(-58, -40, 116, 8, 0, '#FFE2BD') + `<path d="${drips(-58, -72, 116, 6, 5)}" fill="#fff"/>`;
    [[-60, 50, P.red], [-30, 56, P.green], [10, 52, P.yellow], [44, 58, P.blue], [70, 48, P.pink], [-40, -20, P.yellow], [30, -24, P.red]].forEach(([x, y, c]) => { g += `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`; });
    g += rr(-7, -118, 14, 46, 4, '#fff') + `<path d="M-7 -108l14 -8M-7 -94l14 -8M-7 -80l14 -8" stroke="${P.xred}" stroke-width="4"/>`;
    g += `<path d="M0 -150C10 -136 10 -126 0 -122C-10 -126 -10 -136 0 -150Z" fill="${P.orange}"/><path d="M0 -140C5 -132 5 -127 0 -125C-5 -127 -5 -132 0 -140Z" fill="${P.yellow}"/>`;
    g += K.holly(-34, -74, 46) + K.holly(36, -74, 40);
    return `<g transform="translate(${cx} ${cy}) scale(${s / 230})">${g}</g>`;
  };
  IC.food = (cx, cy, s) => {
    let g = `<circle cx="0" cy="20" r="112" fill="#D5DCE8"/><circle cx="0" cy="12" r="110" fill="#fff"/><circle cx="0" cy="12" r="84" fill="none" stroke="#E3E8F1" stroke-width="5"/>`;
    g += `<path d="M-56 60V0H56V60Z" fill="${P.xred}"/><path d="M-56 0H56" stroke="${P.gold}" stroke-width="6"/>${[-40, -20, 0, 20, 40].map(x => `<path d="M${x} 6V58" stroke="#fff" stroke-width="4" opacity="0.5"/>`).join('')}`;
    g += `<path d="M-60 4C-64 -60 64 -60 60 4Z" fill="#C98A4B"/><path d="M-42 -30C-20 -46 20 -46 42 -30" stroke="#8A5A3B" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    [[-30, -14], [-6, -28], [20, -16], [36, -2], [-44, -2], [6, -8]].forEach(([x, y], i) => { g += `<circle cx="${x}" cy="${y}" r="5" fill="${[P.red, P.green, P.orange][i % 3]}"/>`; });
    g += `<path d="M-150 -60V60M-162 -60V-20Q-150 -6 -138 -20V-60" stroke="#9AA3B5" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    g += `<path d="M150 60V-60C168 -40 168 -10 150 0" stroke="#9AA3B5" stroke-width="8" fill="#C8CFDB" stroke-linecap="round" stroke-linejoin="round"/>`;
    g += `<path d="M-20 -90q10 -14 0 -28M8 -92q10 -14 0 -28" stroke="#C7CEDA" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    return `<g transform="translate(${cx} ${cy}) scale(${s / 340})">${g}</g>`;
  };
  IC.mic = (cx, cy, s) => {
    const note = (x, y, c) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="13" ry="10" fill="${c}" transform="rotate(-20)"/><path d="M11 -2V-50L32 -40" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    let g = `<g transform="rotate(-24)">${rr(-17, 10, 34, 120, 14, '#3D4352')}${rr(-21, 6, 42, 18, 6, '#5B6170')}<circle cx="0" cy="-36" r="48" fill="#B8C0CE"/><circle cx="0" cy="-36" r="48" fill="none" stroke="#8D96A8" stroke-width="5"/>
      <path d="M-44 -50H44M-48 -36H48M-44 -22H44M-24 -78V6M0 -84V12M24 -78V6" stroke="#8D96A8" stroke-width="3"/><ellipse cx="-16" cy="-56" rx="12" ry="8" fill="#fff" opacity="0.7"/></g>`;
    g += note(80, -40, P.xred) + note(-90, -70, P.blue) + sparkle(-70, 40, 18, P.yellow) + sparkle(96, 40, 14, P.gold);
    return `<g transform="translate(${cx} ${cy}) scale(${s / 260})">${g}</g>`;
  };
  IC.people = (cx, cy, s) => {
    const fig = (x, y, k, body, skin) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-46 90V40A46 46 0 0 1 46 40V90Z" fill="${body}"/><circle cx="0" cy="-8" r="38" fill="${skin}"/><circle cx="-13" cy="-10" r="4.5" fill="${P.ink}"/><circle cx="13" cy="-10" r="4.5" fill="${P.ink}"/><path d="M-12 6Q0 16 12 6" stroke="${P.ink}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-22" cy="2" r="6" fill="#F28B8B" opacity="0.5"/><circle cx="22" cy="2" r="6" fill="#F28B8B" opacity="0.5"/>${K.santaHat(4, -38, 84, -10)}</g>`;
    const g = fig(-78, 14, 0.88, P.green, '#C68642') + fig(78, 14, 0.88, P.blue, '#8D5524') + fig(0, 0, 1, P.xred, '#F2C49B') + heart(0, 120, 40, P.pink, 0);
    return `<g transform="translate(${cx} ${cy}) scale(${s / 240})">${g}</g>`;
  };
  IC.vip = (cx, cy, s) => {
    const g = `<path d="M-40 40L-70 150L-40 130L-24 160L-6 50Z" fill="${P.xredD}"/><path d="M40 40L70 150L40 130L24 160L6 50Z" fill="${P.xred}"/>` + star(0, 0, 100, P.gold, 0, true) + star(0, 0, 58, P.yellow, 0) + sparkle(-110, -80, 20, P.gold) + sparkle(116, -40, 16, '#fff');
    return `<g transform="translate(${cx} ${cy}) scale(${s / 240})">${g}</g>`;
  };
  IC.orn = (cx, cy, s) => `<g transform="translate(${cx} ${cy}) scale(${s / 300})">${K.ornament(-90, 40, 70, P.red, { string: 120 }) + K.ornament(0, 0, 64, P.gold, { string: 80 }) + K.ornament(92, 50, 72, P.blue, { string: 130 })}${K.bow(0, -140, 120, P.xred)}</g>`;
  K.ICONS = IC;

  const THEMES = [
    { k: 'prefeita', top: 'Presença especial', main: 'Prefeita Fátima Rezende', icon: 'vip', bg: 'red', fill: P.purple, person: { role: 'Prefeita', name: 'Fátima Rezende' } },
    { k: 'secretaria', top: 'Presença especial', main: 'Secretária Elizaneide', icon: 'vip', bg: 'night', fill: P.xred, person: { role: 'Secretária', name: 'Elizaneide' } },
    { k: 'equipe', top: 'Nosso time', main: 'Equipe da creche', icon: 'people', bg: 'green', fill: P.xred },
    { k: 'bolo', top: 'Que delícia!', main: 'Bolo de Natal', icon: 'cake', bg: 'red', fill: P.pink },
    { k: 'comida', top: 'Hora de comer!', main: 'Comida', icon: 'food', bg: 'cream', fill: P.orange },
    { k: 'apresentacoes', top: 'No palco', main: 'Apresentações', icon: 'mic', bg: 'night', fill: P.orange },
    { k: 'decoracoes', top: 'Espírito natalino', main: 'Decorações', icon: 'orn', bg: 'green', fill: P.xred },
  ];
  K.THEMES = THEMES;
  THEMES.forEach((th, ti) => {
    const nm = th.main; const F = [{ k: 'top', label: 'Etiqueta de cima', def: th.top }, { k: 'main', label: 'Título', def: th.main }];
    const val = (v) => Object.assign({ top: th.top, main: th.main }, v || {});
    const icon = (x, y, s) => IC[th.icon](x, y, s);
    const markCol = th.bg === 'cream' ? P.xred : '#fff';
    const id = (n) => `tema_${th.k}_${n}`;
    add({ id: id('01_story_foto'), cat: 'tema', name: `${nm} · story com foto grande`, w: 1080, h: 1920, slots: [{ x: 40, y: 300, w: 1000, h: 1280, r: 44 }], fields: F,
      svg: (v) => { v = val(v); let s = K.withHoles(1080, 1920, [K.rrPath(40, 300, 1000, 1280, 44)], K.bgFill(1080, 1920, th.bg, 900 + ti) + K.snowHills(1080, 1780, 1920, 60 + ti, th.bg === 'cream' ? P.xred : '#fff'));
        s += rr(40, 300, 1000, 1280, 44, 'none', ' stroke="#fff" stroke-width="12"');
        s += criaStack(540, 1690, { top: v.top, main: v.main, mainFill: th.fill, maxW: 820, scale: 0.95 }) + icon(910, 1500, 250) + K.lights(-20, 40, 1100, 40, 16, 40, { size: 22, wire: '#2A2F3A' });
        return s; } });
    add({ id: id('02_tela_cheia'), cat: 'tema', name: `${nm} · tela cheia`, w: 1080, h: 1920, slots: [{ x: 0, y: 0, w: 1080, h: 1920 }], fields: F,
      svg: (v) => { v = val(v); const g = 'tg' + ti;
        return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient></defs><rect y="1100" width="1080" height="820" fill="url(#${g})"/>` +
          K.lights(-20, 30, 1100, 30, 16, 34, { size: 22, wire: '#2A2F3A' }) + icon(540, 1220, 230) + criaStack(540, 1460, { top: v.top, main: v.main, mainFill: th.fill, maxW: 880 }); } });
    add({ id: id('03_grade_3'), cat: 'tema', name: `${nm} · grade 3 fotos grandes`, w: 1080, h: 1920, slots: [{ x: 30, y: 336, w: 1020, h: 860, r: 34 }, { x: 30, y: 1214, w: 501, h: 676, r: 34 }, { x: 549, y: 1214, w: 501, h: 676, r: 34 }], fields: F,
      svg: (v) => { v = val(v); const sl = [[30, 336, 1020, 860], [30, 1214, 501, 676], [549, 1214, 501, 676]];
        let s = K.withHoles(1080, 1920, sl.map(q => K.rrPath(q[0], q[1], q[2], q[3], 34)), K.bgFill(1080, 1920, th.bg, 920 + ti));
        sl.forEach(q => { s += rr(q[0], q[1], q[2], q[3], 34, 'none', ' stroke="#fff" stroke-width="10"'); });
        return s + criaStack(540, 262, { top: v.top, main: v.main, mainFill: th.fill, scale: 0.85, maxW: 760 }) + icon(950, 1150, 190); } });
    add({ id: id('04_capa_reels'), cat: 'tema', name: `${nm} · capa de reels`, w: 1080, h: 1920, slots: [{ x: 0, y: 0, w: 1080, h: 1920 }], fields: F,
      svg: (v) => { v = val(v); return `<rect x="0" y="1040" width="1080" height="320" fill="${th.fill}" opacity="0.95"/><path d="M0 1040H1080M0 1360H1080" stroke="#fff" stroke-width="8"/>` +
        T(v.main, { x: 540, cy: 1200, size: 140, font: 'memo', fill: '#fff', upper: true, maxW: 760 }) + icon(130, 1040, 200) + icon(960, 1360, 150) + tag(540, 1040, v.top, { size: 54, fill: '#fff', color: th.fill, border: 0 }) + K.mark(330, 1400, 50, '#fff'); } });
    add({ id: id('05_post_feed'), cat: 'tema', name: `${nm} · post de feed 4:5`, w: 1080, h: 1350, slots: [{ x: 0, y: 0, w: 1080, h: 1010 }], fields: F,
      svg: (v) => { v = val(v); const band = 'M0 970Q270 910 540 970T1080 970V1350H0Z';
        return `<clipPath id="fbt${ti}"><path d="${band}"/></clipPath><g clip-path="url(#fbt${ti})">${K.bgFill(1080, 1350, th.bg === 'cream' ? 'red' : th.bg, 940 + ti)}</g><path d="M0 970Q270 910 540 970T1080 970" stroke="#fff" stroke-width="12" fill="none"/>` +
          T(v.main, { x: 540, cy: 1130, size: 120, font: 'memo', fill: '#fff', upper: true, maxW: 760 }) + tag(540, 1250, v.top, { size: 48, fill: th.fill }) + icon(110, 960, 170) + K.lights(-20, 26, 1100, 26, 14, 28, { size: 20, wire: '#2A2F3A' }); } });
    add({ id: id('06_sticker'), cat: 'tema', name: `${nm} · sticker`, w: 1080, h: 700, trim: true, up: 2, fields: F,
      svg: (v) => { v = val(v); return icon(540, 200, 260) + tag(540, 440, v.main, { size: 96, fill: th.fill, border: 10, maxW: 980 }) + tag(540, 560, v.top, { size: 54, fill: '#fff', color: th.fill, border: 0, rot: -2 }); } });
    if (th.person) {
      const PF = [{ k: 'role', label: 'Cargo', def: th.person.role }, { k: 'name', label: 'Nome', def: th.person.name }, { k: 'top', label: 'Etiqueta', def: th.top }];
      add({ id: id('07_destaque_pessoa'), cat: 'tema', name: `${nm} · destaque com foto redonda`, w: 1080, h: 1920, slots: [{ x: 160, y: 380, w: 760, h: 760, shape: 'circle' }], fields: PF,
        svg: (v) => { v = Object.assign({ role: th.person.role, name: th.person.name, top: th.top }, v || {});
          let s = K.withHoles(1080, 1920, [K.circPath(540, 760, 380)], K.bgFill(1080, 1920, th.bg, 960 + ti) + K.snowHills(1080, 1760, 1920, 70 + ti));
          s += `<circle cx="540" cy="760" r="392" fill="none" stroke="${P.gold}" stroke-width="22"/><circle cx="540" cy="760" r="372" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 18" stroke-linecap="round"/>`;
          s += tag(540, 300, v.top, { size: 62, fill: P.purple }) + icon(850, 1080, 200);
          s += tag(540, 1250, v.role, { size: 84, fill: th.fill === P.purple ? P.orange : th.fill }) + T(v.name, { x: 540, cy: 1420, size: 130, font: 'script', fill: '#fff', maxW: 960 }) + footerMark(1080, 1920, th.bg === 'night' ? P.night : P.xred, 1800);
          return s; } });
    }
  });

  // ═════════════════════════ 06 STORIES PRONTOS (sem foto) ═════════════════════════
  function readyT(id, name, fields, fn) { add({ id, cat: 'ready', name, w: 1080, h: 1920, fields, svg: fn }); }
  readyT('pronto01_hoje_tem_festa', 'Hoje tem Festa de Natal!', [{ k: 'title', label: 'Título', def: 'Hoje tem Festa de Natal!' }, { k: 'body', label: 'Texto', def: 'Acompanhe tudo por aqui nos stories da creche.' }], (v) => {
    v = Object.assign({ title: 'Hoje tem Festa de Natal!', body: 'Acompanhe tudo por aqui nos stories da creche.' }, v || {});
    return K.bgFill(1080, 1920, 'red', 201) + K.logoAt(240, 330, 600, { mode: 'white' }) + criaStack(540, 1180, { top: 'Creche Gilmar Ribeiro', main: v.title, body: v.body, maxW: 860 }) + K.snowHills(1080, 1700, 1920, 21) + K.tree(150, 1760, 260, { seed: 9 }) + K.gift(820, 1650, 150, P.blue, P.yellow);
  });
  readyT('pronto02_em_instantes', 'Em instantes… (contagem)', [{ k: 'title', label: 'Título', def: 'Em instantes' }, { k: 'sub', label: 'Subtítulo', def: 'a nossa festa vai começar!' }], (v) => {
    v = Object.assign({ title: 'Em instantes', sub: 'a nossa festa vai começar!' }, v || {});
    return K.bgFill(1080, 1920, 'night', 202) + T(v.title, { x: 540, cy: 760, size: 170, font: 'script', fill: '#fff', maxW: 940 }) + tag(540, 960, v.sub, { size: 70, fill: P.xred, maxW: 900 }) +
      K.ornament(300, 420, 90, P.red, { string: 420 }) + K.ornament(560, 300, 70, P.gold, { string: 300 }) + K.ornament(800, 460, 100, P.blue, { string: 460 }) + K.snowHills(1080, 1680, 1920, 22) + footerMark(1080, 1920, P.night, 1800);
  });
  readyT('pronto03_feliz_natal', 'Feliz Natal (mensagem final)', [{ k: 'title', label: 'Título', def: 'Feliz Natal' }, { k: 'body', label: 'Mensagem', def: 'Que o amor, a alegria e a esperança encham o coração de cada família. Obrigado por fazerem parte da nossa história!' }], (v) => {
    v = Object.assign({ title: 'Feliz Natal', body: 'Que o amor, a alegria e a esperança encham o coração de cada família. Obrigado por fazerem parte da nossa história!' }, v || {});
    const lines = K.wrap(v.body, 'f600', 48, 820);
    return K.bgFill(1080, 1920, 'red', 203) + T(v.title, { x: 540, cy: 520, size: 200, font: 'script', fill: '#fff', maxW: 960 }) + lines.map((l, i) => T(l, { x: 540, cy: 760 + i * 66, size: 48, font: 'f600', fill: '#fff' })).join('') +
      K.logoAt(270, 1180, 540, { mode: 'white' }) + K.snowHills(1080, 1740, 1920, 23) + K.lights(-20, 40, 1100, 40, 16, 40, { size: 22, wire: '#5A0A15' });
  });
  readyT('pronto04_obrigado_familias', 'Obrigado, famílias!', [{ k: 'title', label: 'Título', def: 'Obrigado, famílias!' }, { k: 'body', label: 'Texto', def: 'Foi um Natal inesquecível na Creche CRIA Gilmar Ribeiro.' }], (v) => {
    v = Object.assign({ title: 'Obrigado, famílias!', body: 'Foi um Natal inesquecível na Creche CRIA Gilmar Ribeiro.' }, v || {});
    return K.bgFill(1080, 1920, 'cream', 204) + K.logoAt(190, 300, 700, { xmas: true }) + criaStack(540, 1180, { top: 'Feliz Natal', main: v.title, body: v.body, topFill: P.xred, maxW: 860 }) + K.snowHills(1080, 1720, 1920, 24, P.xred);
  });
  readyT('pronto05_vem_ver', 'Vem ver a decoração', [{ k: 'title', label: 'Título', def: 'Vem ver a decoração!' }], (v) => {
    const t = v && v.title != null ? v.title : 'Vem ver a decoração!';
    return K.bgFill(1080, 1920, 'green', 205) + K.tree(540, 1300, 760, { seed: 2, snow: true }) + tag(540, 420, t, { size: 96, fill: P.xred, maxW: 900 }) + K.gift(170, 1170, 170, P.blue, P.yellow) + K.gift(760, 1190, 150, P.red, P.gold) + K.snowHills(1080, 1560, 1920, 25) + footerMark(1080, 1920, P.pine, 1800);
  });
  readyT('pronto06_contagem_regressiva', 'Faltam X dias', [{ k: 'num', label: 'Número', def: '3' }, { k: 'title', label: 'Texto', def: 'dias para a nossa Festa de Natal' }], (v) => {
    v = Object.assign({ num: '3', title: 'dias para a nossa Festa de Natal' }, v || {});
    return K.bgFill(1080, 1920, 'blue', 206) + tag(540, 400, 'Faltam', { size: 90, fill: P.purple }) + `<circle cx="540" cy="915" r="270" fill="${P.xredD}"/><circle cx="540" cy="900" r="270" fill="${P.xred}"/><circle cx="540" cy="900" r="240" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="2 18" stroke-linecap="round"/>` +
      T(v.num, { x: 540, cy: 900, size: 330, font: 'f700', fill: '#fff' }) + K.santaHat(700, 700, 230, 32) + K.wrap(v.title, 'memo', 92, 860).map((l, i) => T(l, { x: 540, cy: 1270 + i * 100, size: 92, font: 'memo', fill: '#fff', upper: true })).join('') + K.snowHills(1080, 1720, 1920, 26) + footerMark(1080, 1920, P.blue, 1810);
  });
  // ── Stories "tem post novo no feed" (mockup de post com a foto) ──
  (function () {
    const icons = (x, y, col) => `<g fill="none" stroke="${col}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M${x} ${y + 12}c-14-14-34-2-26 16c6 12 26 24 26 24s20-12 26-24c8-18-12-30-26-16z"/>
      <path d="M${x + 74} ${y + 30}a24 22 0 1 1 10 18l-14 4l4-12" />
      <path d="M${x + 150} ${y + 6}l52 0l-22 48l-6-22z M${x + 174} ${y + 32}l28-26"/>
      <path d="M${x + 560} ${y + 4}h36v48l-18-12l-18 12z"/></g>`;
    function promo(id, name, kind, bg, d) {
      const reel = kind === 'reels';
      const pw = reel ? 560 : 700, ph = reel ? 996 : 875, px = (1080 - pw) / 2, py = reel ? 520 : 600;
      const cx0 = px - 30, cw = pw + 60, cy0 = py - 80, chh = ph + 80 + (reel ? 40 : 110);
      add({ id, cat: 'ready', name, w: 1080, h: 1920, slots: [{ x: px, y: py, w: pw, h: ph, r: reel ? 18 : 0 }],
        fields: [{ k: 'title', label: 'Título', def: d.title }, { k: 'sub', label: 'Complemento', def: d.sub }, { k: 'body', label: 'Chamada', def: d.body }],
        svg: (v) => {
          v = Object.assign({ title: d.title, sub: d.sub, body: d.body }, v || {});
          const dark = bg === 'night' ? P.nightD : bg === 'green' ? P.pineD : P.xredD;
          let s = K.withHoles(1080, 1920, [K.rrPath(px, py, pw, ph, reel ? 18 : 0)], K.bgFill(1080, 1920, bg, 1600 + id.length) +
            rr(cx0 + 10, cy0 + 26, cw, chh, 34, '#000', ' opacity="0.3"') + rr(cx0, cy0, cw, chh, 34, '#fff'));
          // cabeçalho do post
          s += `<circle cx="${cx0 + 62}" cy="${cy0 + 40}" r="30" fill="${P.cream}" stroke="${P.xred}" stroke-width="4"/>` + K.logoAt(cx0 + 36, cy0 + 18, 52, {}) +
            T('Creche Gilmar Ribeiro', { x: cx0 + 108, cy: cy0 + 40, size: 30, font: 'f700', fill: P.ink, anchor: 'start' }) +
            `<g fill="${P.ink}"><circle cx="${cx0 + cw - 70}" cy="${cy0 + 40}" r="5"/><circle cx="${cx0 + cw - 52}" cy="${cy0 + 40}" r="5"/><circle cx="${cx0 + cw - 34}" cy="${cy0 + 40}" r="5"/></g>`;
          if (kind === 'carrossel') {
            s += rr(px + pw - 110, py + 24, 86, 46, 23, '#000', ' opacity="0.55"') + T('1/10', { x: px + pw - 67, cy: py + 47, size: 26, font: 'f700', fill: '#fff' });
            for (let k = 0; k < 5; k++) s += `<circle cx="${540 - 48 + k * 24}" cy="${py + ph + 50}" r="${k ? 6 : 8}" fill="${k ? '#C9C3D6' : P.blue}"/>`;
            s += `<path d="M${px + pw - 40} ${py + ph / 2 - 40}l36 40l-36 40" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>`;
          }
          if (reel) s += `<circle cx="540" cy="${py + ph / 2}" r="74" fill="#000" opacity="0.45"/><path d="M518 ${py + ph / 2 - 38}l58 38l-58 38z" fill="#fff"/>` + rr(px + pw - 86, py + 24, 62, 62, 16, 'none', ' stroke="#fff" stroke-width="6"') + `<path d="M${px + pw - 66} ${py + 44}l26 11l-26 11z" fill="#fff"/>`;
          if (!reel) s += icons(px + 30, py + ph + 24, P.ink);
          // título
          const tt = 130; s += tag(540, 200, v.title, { size: 96, fill: P.orange, border: 8 }) + K.santaHat(540 - K.tagW(v.title, { size: 96 }) / 2 + 40, 130, 120, -20);
          s += T(v.sub, { x: 540, cy: 345, size: 110, font: 'script', fill: '#fff', maxW: 900, stroke: dark, sw: 14 });
          // chamada para o sticker de link
          const by = cy0 + chh + 120;
          s += T(v.body, { x: 540, cy: Math.min(by, 1760), size: 52, font: 'f700', fill: '#fff', maxW: 920 });
          s += `<path d="M540 ${Math.min(by, 1760) + 50}v60m-26-26l26 28l26-28" fill="none" stroke="${P.gold}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
          s += star(120, 520, 40, P.yellow, 0, true) + K.sparkle(960, 470, 30, '#fff') + heart(970, 1200, 46, P.pink, 12, true) + star(100, 1350, 30, P.teal, 10, true);
          return s;
        } });
    }
    promo('pronto08_carrossel_novo_no_feed', 'Story · Carrossel novo no feed', 'carrossel', 'red', { title: 'Carrossel novo', sub: 'no feed!', body: 'Arraste para o lado e veja tudo' });
    promo('pronto09_reels_novo_no_feed', 'Story · Reels novo no feed', 'reels', 'night', { title: 'Reels novo', sub: 'já está no ar!', body: 'Assista agora no nosso perfil' });
    promo('pronto10_post_novo_no_feed', 'Story · Post novo no feed', 'post', 'green', { title: 'Post novo', sub: 'no feed!', body: 'Toque no link e confira' });
    promo('pronto11_voce_aparece_no_carrossel', 'Story · Você aparece no carrossel?', 'carrossel', 'night', { title: 'Você aparece', sub: 'no nosso carrossel?', body: 'Corre lá no feed para ver!' });
    promo('pronto12_reels_da_festa', 'Story · Reels da festa no ar', 'reels', 'red', { title: 'Reels da festa', sub: 'Festa de Natal', body: 'Dá o play no nosso perfil' });
  })();
  readyT('pronto07_enquete_fundo', 'Fundo p/ enquete / caixinha', [{ k: 'title', label: 'Pergunta', def: 'Qual foi o momento mais lindo da festa?' }], (v) => {
    const t = v && v.title != null ? v.title : 'Qual foi o momento mais lindo da festa?';
    return K.bgFill(1080, 1920, 'red', 207) + K.wrap(t, 'memo', 104, 880).map((l, i, a) => T(l, { x: 540, cy: 560 - (a.length - 1) * 56 + i * 112, size: 104, font: 'memo', fill: '#fff', upper: true })).join('') + rr(190, 820, 700, 420, 40, 'rgba(255,255,255,0.12)') + T('(cole a enquete aqui)', { x: 540, cy: 1030, size: 40, font: 'f500', fill: '#fff', opacity: 0.6 }) + K.snowHills(1080, 1720, 1920, 27) + footerMark(1080, 1920, '#fff', 1810);
  });
  ['red', 'green', 'night', 'cream', 'blue', 'stripes'].forEach((bg, i) => readyT('fundo0' + (i + 1) + '_' + bg, 'Fundo liso natalino · ' + ['vermelho', 'verde', 'noite', 'confete', 'azul', 'listras'][i], [], () => K.bgFill(1080, 1920, bg, 300 + i) + (bg === 'stripes' ? '' : K.snowHills(1080, 1760, 1920, 30 + i, bg === 'cream' ? P.xred : '#fff'))));

  // ═════════════════════════ 07 FEED / CARROSSEL (4:5) ═════════════════════════
  add({ id: 'feed01_capa_carrossel', cat: 'feed', name: 'Capa do carrossel', w: 1080, h: 1350, slots: [{ x: 0, y: 0, w: 1080, h: 960 }],
    fields: [{ k: 'title', label: 'Título', def: 'Festa de Natal' }, { k: 'sub', label: 'Subtítulo', def: 'Creche CRIA Gilmar Ribeiro' }],
    svg: (v) => {
      v = Object.assign({ title: 'Festa de Natal', sub: 'Creche CRIA Gilmar Ribeiro' }, v || {});
      const band = 'M0 920Q270 860 540 920T1080 920V1350H0Z';
      let s = `<clipPath id="fb1"><path d="${band}"/></clipPath><g clip-path="url(#fb1)">${K.bgFill(1080, 1350, 'red', 401)}</g><path d="M0 920Q270 860 540 920T1080 920" stroke="#fff" stroke-width="12" fill="none"/>`;
      s += K.lights(-20, 30, 1100, 30, 14, 30, { size: 22, wire: '#2A2F3A' });
      s += T(v.title, { x: 540, cy: 1080, size: 140, font: 'memo', fill: '#fff', upper: true, maxW: 940 }) + tag(540, 1210, v.sub, { size: 52, fill: P.orange, upper: false, font: 'f600', padX: 30 });
      s += star(90, 1100, 34, P.yellow, -10, true) + heart(990, 1090, 70, P.pink, 12, true) + K.holly(70, 950, 90) + K.holly(1010, 960, 80);
      return s;
    } });
  add({ id: 'feed02_foto_inteira', cat: 'feed', name: 'Foto inteira com moldura', w: 1080, h: 1350, slots: [{ x: 40, y: 40, w: 1000, h: 1270, r: 36 }],
    svg: () => K.withHoles(1080, 1350, [K.rrPath(40, 40, 1000, 1270, 36)], K.bgFill(1080, 1350, 'red', 402)) + rr(40, 40, 1000, 1270, 36, 'none', ' stroke="#fff" stroke-width="8"') + K.mark(80, 1222, 46, '#fff') + star(1010, 70, 34, P.yellow, 10, true) + K.holly(80, 80, 90) });
  add({ id: 'feed03_duas_fotos', cat: 'feed', name: 'Duas fotos (polaroid)', w: 1080, h: 1350, slots: [{ x: 90, y: 150, w: 430, h: 560, rot: -4 }, { x: 560, y: 560, w: 430, h: 560, rot: 4 }],
    fields: [{ k: 'title', label: 'Legenda', def: 'Momentos de Natal' }],
    svg: (v) => {
      const t = v && v.title != null ? v.title : 'Momentos de Natal'; const sl = [{ x: 90, y: 150, w: 430, h: 560, rot: -4 }, { x: 560, y: 560, w: 430, h: 560, rot: 4 }];
      let bg = K.bgFill(1080, 1350, 'cream', 403);
      sl.forEach(q => { bg += `<g transform="rotate(${q.rot} ${q.x + q.w / 2} ${q.y + q.h / 2})">${rr(q.x - 24 + 8, q.y - 24 + 12, q.w + 48, q.h + 110, 8, 'rgba(0,0,0,0.2)')}${rr(q.x - 24, q.y - 24, q.w + 48, q.h + 110, 8, '#fff')}</g>`; });
      const holes = sl.map(q => { const h = new String(K.rrPath(q.x, q.y, q.w, q.h, 2)); h.tr = `rotate(${q.rot} ${q.x + q.w / 2} ${q.y + q.h / 2})`; return h; });
      let s = K.withHoles(1080, 1350, holes, bg);
      s += T(t, { x: 300, cy: 1050, size: 64, font: 'script', fill: P.xred, maxW: 440, rot: -4 }) + K.mark(620, 230, 40, P.xred) + K.bow(305, 130, 90, P.xred) + K.bow(775, 540, 90, P.pine);
      return s;
    } });
  add({ id: 'feed04_tres_fotos', cat: 'feed', name: 'Três fotos (mosaico)', w: 1080, h: 1350, slots: [{ x: 40, y: 40, w: 1000, h: 700, r: 30 }, { x: 40, y: 760, w: 490, h: 550, r: 30 }, { x: 550, y: 760, w: 490, h: 550, r: 30 }],
    svg: () => K.withHoles(1080, 1350, [K.rrPath(40, 40, 1000, 700, 30), K.rrPath(40, 760, 490, 550, 30), K.rrPath(550, 760, 490, 550, 30)], K.bgFill(1080, 1350, 'green', 404)) + star(1020, 60, 32, P.yellow, 0, true) + K.santaHat(110, 60, 120, -24) });
  add({ id: 'feed05_quatro_fotos', cat: 'feed', name: 'Quatro fotos (2×2)', w: 1080, h: 1350, slots: [0, 1].flatMap(r => [0, 1].map(c => ({ x: 40 + c * 510, y: 40 + r * 645, w: 490, h: 625, r: 28 }))),
    svg: () => K.withHoles(1080, 1350, [0, 1].flatMap(r => [0, 1].map(c => K.rrPath(40 + c * 510, 40 + r * 645, 490, 625, 28))), K.bgFill(1080, 1350, 'red', 405)) + `<circle cx="540" cy="675" r="84" fill="#fff"/>` + K.logoAt(474, 615, 132, { xmas: true }) });
  add({ id: 'feed06_fala_citacao', cat: 'feed', name: 'Fala com foto (citação)', w: 1080, h: 1350, slots: [{ x: 340, y: 110, w: 400, h: 400, shape: 'circle' }],
    fields: [{ k: 'quote', label: 'Fala', def: 'Ver o brilho nos olhos das crianças é o melhor presente de Natal.' }, { k: 'name', label: 'Nome', def: '' }, { k: 'role', label: 'Função', def: 'Professora' }],
    svg: (v) => {
      v = Object.assign({ quote: 'Ver o brilho nos olhos das crianças é o melhor presente de Natal.', name: '', role: 'Professora' }, v || {});
      let s = K.withHoles(1080, 1350, [K.circPath(540, 310, 200)], K.bgFill(1080, 1350, 'cream', 406));
      s += `<circle cx="540" cy="310" r="208" fill="none" stroke="${P.xred}" stroke-width="16"/>` + K.santaHat(650, 130, 200, 20);
      s += T('“', { x: 140, y: 760, size: 260, font: 'script', fill: P.xred, opacity: 0.9 });
      const lines = K.wrap(v.quote, 'f600', 58, 840); lines.forEach((l, i) => { s += T(l, { x: 540, cy: 650 + i * 76, size: 58, font: 'f600', fill: P.ink }); });
      const yN = 650 + lines.length * 76 + 50;
      if (v.name) s += T(v.name, { x: 540, cy: yN, size: 64, font: 'script', fill: P.xred, maxW: 800 });
      if (v.role) s += tag(540, yN + 90, v.role, { size: 52, fill: P.green });
      s += K.snowHills(1080, 1250, 1350, 41, P.xred);
      return s;
    } });
  add({ id: 'feed07_encerramento', cat: 'feed', name: 'Encerramento: Obrigado / Feliz Natal', w: 1080, h: 1350,
    fields: [{ k: 'title', label: 'Título', def: 'Feliz Natal' }, { k: 'body', label: 'Mensagem', def: 'Obrigado a todas as famílias, professores e equipe por um Natal tão especial!' }],
    svg: (v) => {
      v = Object.assign({ title: 'Feliz Natal', body: 'Obrigado a todas as famílias, professores e equipe por um Natal tão especial!' }, v || {});
      return K.bgFill(1080, 1350, 'red', 407) + T(v.title, { x: 540, cy: 260, size: 170, font: 'script', fill: '#fff', maxW: 960 }) + K.wrap(v.body, 'f600', 46, 820).map((l, i) => T(l, { x: 540, cy: 450 + i * 62, size: 46, font: 'f600', fill: '#fff' })).join('') + K.logoAt(300, 640, 480, { mode: 'white' }) + K.snowHills(1080, 1200, 1350, 42);
    } });
  add({ id: 'feed08_panorama_3', cat: 'feed', name: 'Carrossel panorâmico contínuo (3 slides)', w: 3240, h: 1350, slices: 3,
    slots: [{ x: 60, y: 170, w: 960, h: 1000, r: 36 }, { x: 1140, y: 120, w: 960, h: 1100, r: 36 }, { x: 2220, y: 170, w: 960, h: 1000, r: 36 }],
    fields: [{ k: 'title', label: 'Título', def: 'Nossa Festa de Natal' }],
    svg: (v) => {
      const t = v && v.title != null ? v.title : 'Nossa Festa de Natal';
      const sl = [[60, 170, 960, 1000], [1140, 120, 960, 1100], [2220, 170, 960, 1000]];
      let s = K.withHoles(3240, 1350, sl.map(q => K.rrPath(q[0], q[1], q[2], q[3], 36)), K.bgFill(3240, 1350, 'red', 408) + K.snowHills(3240, 1240, 1350, 43));
      sl.forEach(q => { s += rr(q[0], q[1], q[2], q[3], 36, 'none', ' stroke="#fff" stroke-width="10"'); });
      s += K.lights(-20, 60, 1650, 70, 18, 40, { size: 24, wire: '#5A0A15' }) + K.lights(1590, 70, 3260, 60, 18, 40, { size: 24, wire: '#5A0A15' });
      s += tag(1620, 1250, t, { size: 74, fill: P.orange }) + star(1050, 640, 46, P.yellow, 0, true) + star(2190, 700, 40, P.yellow, 0, true) + K.mark(2840, 1255, 46, '#fff');
      return s;
    } });

  // ═════════════════════════ 14 CARROSSÉIS PANORÂMICOS (10 páginas 4:5 · fotos soltas sobre o vermelho de Natal) ═════════════════════════
  (function () {
    const SW = 1080, SH = 1350, N = 10, W = SW * N, X = (i) => i * SW;
    const up = (s) => String(s).toLocaleUpperCase('pt-BR');
    const f = (n) => Math.round(n * 10) / 10;
    const GOLD = P.gold, CREAM = P.cream;
    const RAD = 16;
    // foto solta: [x, y, w, h, rot] em coordenadas do panorama
    const slotOf = (p) => Object.assign({ x: p[0], y: p[1], w: p[2], h: p[3], r: p[5] === 'flat' ? 0 : RAD }, p[4] ? { rot: p[4] } : {});
    const holeOf = (sl) => { const h = new String(K.rrPath(sl.x, sl.y, sl.w, sl.h, sl.r)); if (sl.rot) h.tr = `rotate(${sl.rot} ${sl.x + sl.w / 2} ${sl.y + sl.h / 2})`; return h; };
    const holePath = (sl) => `<path d="${K.rrPath(sl.x, sl.y, sl.w, sl.h, sl.r)}"${sl.rot ? ` transform="rotate(${sl.rot} ${sl.x + sl.w / 2} ${sl.y + sl.h / 2})"` : ''} fill="#000"/>`;
    function shadows(slots, flat) { // sombra de cada foto por cima das fotos de baixo e por baixo das de cima
      let defs = '', out = '';
      slots.forEach((sl, k) => {
        if (flat[k]) return;
        const id = 'pm' + k;
        defs += `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${SH}"><rect width="${W}" height="${SH}" fill="#fff"/>${slots.slice(k).map(holePath).join('')}</mask>`;
        const tr = sl.rot ? ` transform="rotate(${sl.rot} ${sl.x + sl.w / 2} ${sl.y + sl.h / 2})"` : '';
        out += `<g mask="url(#${id})"><g${tr}>${rr(sl.x + 14, sl.y + 26, sl.w, sl.h, sl.r, '#3A0008', ' opacity="0.45" filter="url(#psh1)"')}${rr(sl.x + 3, sl.y + 6, sl.w, sl.h, sl.r, '#2A0006', ' opacity="0.35" filter="url(#psh2)"')}</g></g>`;
      });
      return { defs, out };
    }
    const DEFS = `<filter id="psh1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22"/></filter><filter id="psh2" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5"/></filter>
      <radialGradient id="pglow"><stop offset="0" stop-color="#FF5A6A" stop-opacity="0.35"/><stop offset="1" stop-color="#FF5A6A" stop-opacity="0"/></radialGradient>
      <radialGradient id="pvig"><stop offset="0.55" stop-color="#5A0010" stop-opacity="0"/><stop offset="1" stop-color="#5A0010" stop-opacity="0.55"/></radialGradient>
      <linearGradient id="fadeR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.xred}" stop-opacity="0"/><stop offset="1" stop-color="${P.xred}" stop-opacity="1"/></linearGradient>
      <radialGradient id="beam2" cx="0.5" cy="0" r="1"><stop offset="0" stop-color="#FFF1C9" stop-opacity="0.32"/><stop offset="1" stop-color="#FFF1C9" stop-opacity="0"/></radialGradient>`;
    function redBg(seed, o) {
      o = o || {}; let s = K.bgFill(W, SH, 'red', seed);
      for (let k = 0; k < N; k++) s += `<rect x="${X(k)}" y="0" width="${SW}" height="${SH}" fill="url(#pvig)" opacity="0.7"/>`;
      for (let k = 0; k < 7; k++) s += `<circle cx="${500 + k * 1650}" cy="${k % 2 ? 300 : 1000}" r="850" fill="url(#pglow)"/>`;
      if (o.trail) { // trilha pontilhada contínua atrás das fotos
        let d = ''; for (let x = -20; x <= W + 20; x += 30) { const y = o.trail.y + o.trail.a * Math.sin((x + o.trail.p) / o.trail.l * Math.PI * 2); d += (d ? 'L' : 'M') + f(x) + ' ' + f(y); }
        s += `<path d="${d}" fill="none" stroke="${o.trail.c || '#fff'}" stroke-width="6" stroke-dasharray="2 18" stroke-linecap="round" opacity="0.75"/>`;
      }
      return s;
    }
    function stk(list) { // adesivos soltos de Natal
      return list.map(([t, x, y, s, r]) => {
        r = r || 0;
        if (t === 'holly') return K.holly(x, y, s);
        if (t === 'star') return star(x, y, s, GOLD, r, false);
        if (t === 'wstar') return star(x, y, s, '#fff', r, false);
        if (t === 'spark') return K.sparkle(x, y, s, '#fff', r);
        if (t === 'gspark') return K.sparkle(x, y, s, GOLD, r);
        if (t === 'orn') return K.ornament(x, y, s, r === 1 ? P.pine : r === 2 ? '#fff' : GOLD, { band: true });
        if (t === 'hang') return K.ornament(x, y, s, r === 1 ? P.pine : r === 2 ? '#F4F0E8' : GOLD, { string: y });
        if (t === 'cane') return K.candyCane(x, y, s, r);
        if (t === 'gift') return K.gift(x - s / 2, y - s / 2, s, P.pine, GOLD);
        if (t === 'bell') return K.bell(x, y, s, GOLD, r);
        if (t === 'flake') return K.snowflake(x, y, s, '#fff', s * 0.09, r);
        if (t === 'hat') return K.santaHat(x, y, s, r);
        if (t === 'heart') return heart(x, y, s, '#fff', r, false);
        return '';
      }).join('');
    }
    const label = (s, o) => T(up(s), Object.assign({ size: 28, font: 'f700', ls: 0.2, fill: GOLD }, o));
    const pageNums = () => { let s = ''; for (let k = 1; k < N; k++) s += T(`${String(k + 1).padStart(2, '0')} / ${N}`, { x: X(k) + 1030, cy: 1312, size: 24, font: 'f700', fill: CREAM, anchor: 'end', ls: 0.12, opacity: 0.8 }); return s; };
    const swipe = (y) => T('DESLIZE', { x: 900, cy: y, size: 26, font: 'f700', fill: GOLD, anchor: 'end', ls: 0.22 }) + `<path d="M918 ${y}H1032M1012 ${y - 14}L1034 ${y}L1012 ${y + 14}" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    const big = (s, x, cy, size, o) => T(up(s), Object.assign({ x, cy, size, font: 'memo', fill: CREAM, ls: 0.04 }, o));
    const scr = (s, x, cy, size, o) => T(s, Object.assign({ x, cy, size, font: 'script', fill: '#fff' }, o));
    const lights = (from) => { let s = ''; for (let k = from || 0; k < N; k++) s += K.lights(X(k) - 6, 12, X(k + 1) + 6, 12, 12, 24, { size: 20, wire: '#4A0A14' }); return s; };
    const closing = (x9, v, extra) => K.logoAt(x9 + 330, 130, 420, { mode: 'white', xmas: true }) + scr(v.end, x9 + 540, 700, 124, { maxW: 940 }) +
      K.wrap(v.endBody, 'f600', 42, 820).map((l, k) => T(l, { x: x9 + 540, cy: 850 + k * 60, size: 42, font: 'f600', fill: CREAM })).join('') + (extra || '');

    function panoT(id, name, fields, build) {
      const val = (v) => { const o = {}; fields.forEach(fl => { o[fl.k] = v && v[fl.k] != null ? v[fl.k] : fl.def; }); return o; };
      let sc = null;
      const tpl = add({ id, cat: 'pano', name, w: W, h: SH, slices: N, fields,
        svg: (v0) => {
          const c = build(val(v0)); const slots = c.photos.map(slotOf); const flat = c.photos.map(p => p[5] === 'flat');
          const sh = shadows(slots, flat);
          return `<defs>${DEFS}${sh.defs}</defs>` + K.withHoles(W, SH, slots.map(holeOf), c.bg) + sh.out + (c.over || '') + c.top + pageNums();
        } });
      Object.defineProperty(tpl, 'slots', { get: () => sc || (sc = build(val()).photos.map(slotOf)), set: () => {} });
    }
    const FLD = (title, sub, end, endBody) => [{ k: 'title', label: 'Título da capa', def: title }, { k: 'sub', label: 'Frase da capa', def: sub }, { k: 'end', label: 'Título final', def: end }, { k: 'endBody', label: 'Mensagem final', def: endBody }];

    // ───── 1 · NOSSA EQUIPE ─────
    panoT('carrossel01_nossa_equipe', 'Nossa Equipe · capa com a foto da equipe em cima', FLD('Equipe', 'Nossa', 'Obrigado, equipe!', 'Cada detalhe desta festa foi feito com amor por vocês. Feliz Natal!'), (v) => {
      const photos = [[0, 0, 1080, 820, 0, 'flat'],
        [X(1) + 80, 140, 760, 900, -4], [X(1) + 700, 620, 560, 640, 5],
        [X(2) + 330, 110, 680, 820, 3],
        [X(3) + 60, 160, 600, 760, -3], [X(3) + 560, 480, 500, 680, 4],
        [X(4) + 120, 220, 1300, 860, -2], [X(5) + 400, 110, 600, 520, 6], [X(5) + 430, 700, 560, 520, -4],
        [X(6) + 90, 150, 900, 700, 3],
        [X(7) + 60, 380, 560, 700, -6], [X(7) + 520, 150, 700, 560, 4], [X(8) + 220, 560, 760, 620, -3]];
      let top = `<rect x="0" y="540" width="1080" height="282" fill="url(#fadeR)"/>` + K.lights(-10, 10, 1090, 10, 13, 22, { size: 20, wire: '#4A0A14' });
      top += label('Creche CRIA Gilmar Ribeiro · Natal', { x: 540, cy: 850 }) + big(v.title, 540, 1100, 330, { maxW: 980 }) + scr(v.sub, 330, 935, 150, { maxW: 560, stroke: P.xred, sw: 16, rot: -6 }) + swipe(1290) + K.mark(50, 1262, 40, CREAM);
      top += stk([['star', 905, 930, 34], ['spark', 960, 990, 18], ['holly', 1010, 760, 110]]);
      top += scr('Quem faz a', X(1) + 90, 1140, 70, { anchor: 'start' }) + big('Magia acontecer', X(1) + 90, 1245, 104, { anchor: 'start', maxW: 560 });
      top += big('Dedicação', X(2) + 640, 1170, 150, { fill: GOLD, maxW: 700 }) + stk([['hang', X(2) + 140, 260, 60, 2], ['spark', X(2) + 230, 520, 22]]);
      top += big('Carinho', X(3) + 60, 1080, 170, { anchor: 'start', maxW: 420 }) + scr('em cada detalhe', X(3) + 80, 1200, 60, { anchor: 'start', fill: GOLD });
      top += stk([['holly', X(3) + 600, 470, 100], ['star', X(4) + 1040, 210, 30]]);
      top += big('Alegria', X(4) + 120, 1180, 150, { anchor: 'start' }) + scr('que contagia', X(4) + 130, 1285, 60, { anchor: 'start', fill: GOLD }) + stk([['cane', X(5) + 210, 1150, 150, -18]]);
      top += big('União', X(6) + 540, 1010, 220, { fill: GOLD }) + scr('faz a força', X(6) + 540, 1150, 72) + stk([['orn', X(6) + 960, 150, 50, 1], ['spark', X(6) + 100, 900, 24]]);
      top += big('Time CRIA', X(7) + 800, 1210, 140, { maxW: 460 }) + K.santaHat(X(7) + 1010, 1080, 90, 20);
      top += scr('Feito com amor', X(8) + 640, 300, 84, { maxW: 560 }) + stk([['holly', X(8) + 950, 560, 100], ['star', X(8) + 420, 420, 26]]);
      top += closing(X(9), v, label('#NatalCRIA  ·  Creche Gilmar Ribeiro', { x: X(9) + 540, cy: 1250, size: 24 }) + stk([['holly', X(9) + 150, 1110, 120], ['gift', X(9) + 920, 1090, 120], ['star', X(9) + 540, 1130, 26]]));
      return { photos, bg: redBg(1601, { trail: { y: 1100, a: 140, l: 2600, p: 0 } }), top };
    });

    // ───── 2 · FESTA DE NATAL ─────
    panoT('carrossel02_festa_de_natal', 'Festa de Natal · os melhores momentos (fotos soltas e créditos finais)', FLD('Festa', 'de Natal', 'Fim', 'Até o próximo Natal! Obrigado a todas as famílias que fizeram parte desta história.'), (v) => {
      const photos = [[140, 470, 760, 640, -4], [700, 860, 440, 380, 7],
        [X(1) + 180, 120, 640, 760, 3],
        [X(2) + 120, 300, 1100, 760, -2], [X(3) + 300, 120, 640, 520, 5], [X(3) + 260, 700, 720, 520, -3],
        [X(4) + 60, 160, 540, 700, -5], [X(4) + 480, 420, 560, 720, 4],
        [X(5) + 160, 200, 860, 980, 2], [X(6) - 120, 270, 620, 460, -6], [X(6) + 380, 640, 640, 600, 5],
        [X(7) + 100, 130, 880, 640, -3],
        [X(8) + 70, 200, 620, 820, 4], [X(8) + 600, 600, 440, 520, -5]];
      let top = lights(0) + label('Creche CRIA Gilmar Ribeiro apresenta', { x: 540, cy: 110, fill: CREAM, size: 26 }) + big(v.title, 470, 270, 250, { maxW: 800 }) + scr(v.sub, 690, 380, 120, { fill: GOLD, stroke: P.xred, sw: 14 });
      top += scr('os melhores momentos', 330, 1250, 60) + swipe(1252) + stk([['star', 100, 420, 34], ['spark', 980, 300, 26], ['holly', 120, 1080, 100]]);
      top += big('Chegada', X(1) + 540, 1060, 150) + scr('das famílias', X(1) + 540, 1180, 72, { fill: GOLD });
      top += scr('Abraços', X(2) + 120, 190, 110, { anchor: 'start' }) + stk([['heart', X(2) + 560, 180, 46, 10], ['cane', X(3) + 1000, 1180, 150, 18]]);
      top += big('Música', X(4) + 70, 1010, 130, { anchor: 'start', maxW: 330 }) + scr('e alegria', X(4) + 90, 1130, 64, { anchor: 'start', fill: GOLD }) + stk([['bell', X(4) + 560, 240, 90, -12]]);
      top += big('Papai Noel', X(6) + 720, 170, 120, { maxW: 470 }) + K.santaHat(X(6) + 470, 120, 110, -18) + stk([['flake', X(5) + 90, 1200, 40, 0], ['spark', X(6) + 1010, 560, 24]]);
      top += big('Sorrisos', X(7) + 540, 930, 170, { fill: GOLD }) + scr('que aquecem o coração', X(7) + 540, 1060, 64) + stk([['holly', X(7) + 980, 150, 110], ['orn', X(7) + 150, 1180, 50, 1]]);
      top += scr('Magia', X(8) + 870, 1180, 110) + stk([['star', X(8) + 880, 300, 30], ['gspark', X(8) + 820, 420, 20]]);
      const x9 = X(9);
      top += scr(v.end, x9 + 540, 300, 250);
      [['Direção', 'Equipe da creche'], ['Elenco', 'Nossas crianças'], ['Participação especial', 'As famílias'], ['Trilha sonora', 'Muito amor e alegria']].forEach(([a, b], k) => { top += label(a, { x: x9 + 540, cy: 540 + k * 120, size: 24 }) + T(b, { x: x9 + 540, cy: 585 + k * 120, size: 48, font: 'f600', fill: CREAM }); });
      top += K.wrap(v.endBody, 'f600', 34, 760).map((l, k) => T(l, { x: x9 + 540, cy: 1060 + k * 48, size: 34, font: 'f600', fill: '#fff', opacity: 0.9 })).join('') + K.mark(x9 + 60, 1262, 40, CREAM);
      return { photos, bg: redBg(1602, { trail: { y: 640, a: 330, l: 3000, p: 400, c: GOLD } }), top };
    });

    // ───── 3 · APRESENTAÇÕES ─────
    panoT('carrossel03_apresentacoes', 'Apresentações · nossos pequenos no palco (holofotes e estrelas)', FLD('Apresentações', 'Nossos pequenos no palco', 'Bravo!', 'Obrigado, pequenos artistas! Vocês encheram a nossa festa de alegria.'), (v) => {
      const photos = [[120, 300, 840, 700, -3],
        [X(1) + 90, 160, 700, 860, 4], [X(1) + 760, 300, 760, 600, -3],
        [X(2) + 500, 620, 520, 620, 5],
        [X(3) + 140, 130, 800, 900, -2],
        [X(4) + 60, 380, 600, 640, -5], [X(4) + 560, 140, 820, 620, 3], [X(5) + 260, 700, 760, 520, -4],
        [X(6) + 150, 220, 780, 780, 3],
        [X(7) + 80, 160, 640, 820, -4], [X(7) + 640, 420, 900, 640, 3], [X(8) + 520, 110, 500, 600, 6]];
      let bg = redBg(1603);
      for (let k = 0; k < 15; k++) { const cx = 300 + k * 720; bg += `<path d="M${cx - 40} 0L${cx + 40} 0L${cx + 460} ${SH}L${cx - 460} ${SH}Z" fill="url(#beam2)" opacity="${k % 2 ? 0.55 : 0.85}"/>`; }
      let top = label('Creche CRIA Gilmar Ribeiro', { x: 540, cy: 110 }) + big(v.title, 540, 1120, 150, { maxW: 960, fill: GOLD }) + scr(v.sub, 540, 1235, 66, { maxW: 900 }) + swipe(1310);
      top += stk([['star', 120, 240, 40], ['star', 960, 230, 30, 10], ['wstar', 1010, 1000, 24], ['spark', 70, 1010, 24]]);
      top += scr('Que talento!', X(1) + 540, 1170, 84) + stk([['star', X(1) + 60, 120, 30]]);
      top += big('Cantando', X(2) + 760, 220, 130, { maxW: 440 }) + scr('o Natal', X(2) + 760, 350, 84, { fill: GOLD }) + stk([['bell', X(2) + 300, 1100, 100, -10]]);
      top += big('Brilharam!', X(3) + 540, 1210, 150, { fill: GOLD }) + stk([['star', X(3) + 110, 140, 44], ['star', X(3) + 980, 1000, 34, 12], ['gspark', X(3) + 980, 160, 26]]);
      top += big('Aplausos!', X(4) + 100, 1170, 140, { anchor: 'start', maxW: 520 }) + scr('Estrelas', X(5) + 720, 200, 96) + big('da creche', X(5) + 720, 330, 90, { fill: GOLD });
      top += scr('Que orgulho!', X(6) + 540, 1150, 100) + stk([['star', X(6) + 120, 230, 36], ['star', X(6) + 960, 1010, 30], ['wstar', X(6) + 970, 220, 22]]);
      top += scr('Cantando e dançando', X(7) + 90, 1150, 66, { anchor: 'start', maxW: 520 }) + big('No palco', X(8) + 770, 900, 130, { maxW: 480 }) + scr('da creche', X(8) + 770, 1030, 76, { fill: GOLD });
      top += closing(X(9), v, stk([['star', X(9) + 140, 1140, 40], ['star', X(9) + 940, 1150, 34, 12], ['wstar', X(9) + 540, 1170, 26]]));
      return { photos, bg, top };
    });

    // ───── 4 · DECORAÇÃO ─────
    panoT('carrossel04_decoracao', 'Decoração · cada cantinho com carinho (bolas de Natal penduradas)', FLD('Decoração', 'de Natal', 'Feliz Natal!', 'Cada cantinho da creche foi enfeitado com carinho pela equipe e pelas crianças.'), (v) => {
      const photos = [[220, 250, 640, 700, 3],
        [X(1) + 60, 300, 620, 760, -4], [X(1) + 600, 180, 900, 640, 3], [X(2) + 460, 600, 560, 660, -3],
        [X(3) + 100, 150, 880, 680, 2],
        [X(4) + 120, 160, 560, 720, 5], [X(4) + 600, 420, 960, 660, -3], [X(5) + 560, 120, 460, 560, 6],
        [X(6) + 140, 270, 800, 840, -2],
        [X(7) + 80, 200, 700, 520, 4], [X(7) + 300, 680, 640, 520, -4], [X(7) + 860, 260, 820, 900, 3]];
      const pts = []; for (let xx = -40; xx <= W + 40; xx += 270) pts.push([xx, (xx / 270) % 2 ? 36 : 66]);
      let top = K.garland(pts, { seed: 4, th: 40 });
      top += stk([['hang', 110, 300, 56, 0], ['hang', 970, 200, 44, 2], ['hang', 960, 420, 34, 1]]) + label('Creche CRIA Gilmar Ribeiro', { x: 540, cy: 1060 }) + big(v.title, 540, 1145, 160, { maxW: 960 }) + scr(v.sub, 660, 1240, 84, { fill: GOLD, stroke: P.xred, sw: 12 }) + swipe(1316);
      top += scr('Cada cantinho', X(1) + 800, 1000, 70, { maxW: 400 }) + big('com carinho', X(1) + 800, 1150, 90, { fill: GOLD, maxW: 420 }) + stk([['hang', X(2) + 230, 360, 50, 2], ['holly', X(2) + 250, 1150, 110]]);
      top += big('Brilho', X(3) + 540, 960, 200, { fill: GOLD }) + scr('em todo lugar', X(3) + 540, 1110, 76) + stk([['gspark', X(3) + 120, 1000, 30], ['spark', X(3) + 960, 1040, 24]]);
      top += scr('Detalhes', X(4) + 120, 1000, 90, { anchor: 'start' }) + big('que encantam', X(4) + 120, 1110, 80, { anchor: 'start', maxW: 460, fill: GOLD });
      top += scr('Feita pelas', X(5) + 780, 860, 70) + big('crianças', X(5) + 780, 990, 110, { maxW: 440 }) + stk([['hang', X(5) + 300, 260, 50, 1], ['cane', X(5) + 960, 1200, 140, 16]]);
      top += scr('Encanto', X(6) + 540, 1215, 100) + stk([['hang', X(6) + 1000, 520, 46, 0], ['hang', X(6) + 80, 200, 40, 2]]);
      top += scr('Que lindo!', X(8) + 840, 640, 84, { maxW: 360 }) + stk([['holly', X(8) + 820, 1120, 120], ['star', X(8) + 900, 470, 30]]);
      top += closing(X(9), v, stk([['hang', X(9) + 140, 340, 70, 0], ['hang', X(9) + 940, 260, 56, 2], ['hang', X(9) + 840, 460, 40, 1], ['holly', X(9) + 540, 1180, 120]]));
      return { photos, bg: redBg(1604, { trail: { y: 1180, a: 90, l: 1800, p: 200 } }), top };
    });

    // ───── 5 · CEIA ─────
    panoT('carrossel05_ceia_bolo_e_comida', 'Ceia, bolo e comida · hora de comer!', FLD('Ceia', 'de Natal', 'Obrigado, cozinha!', 'Cada prato foi preparado com muito carinho para as nossas crianças.'), (v) => {
      const photos = [[150, 430, 780, 640, -3], [620, 210, 440, 330, 6],
        [X(1) + 100, 180, 640, 820, 4], [X(1) + 720, 420, 820, 580, -3], [X(2) + 500, 110, 520, 400, 5],
        [X(3) + 120, 170, 840, 840, 3],
        [X(4) + 80, 380, 600, 700, -4], [X(4) + 620, 160, 760, 560, 4], [X(5) + 300, 650, 700, 560, -3],
        [X(6) + 100, 140, 880, 660, -2],
        [X(7) + 60, 240, 560, 740, 5], [X(7) + 560, 540, 900, 600, -3], [X(8) + 460, 140, 560, 680, 4]];
      const IC = K.ICONS || {};
      let top = label('Creche CRIA Gilmar Ribeiro', { x: 310, cy: 92, size: 24 }) + big(v.title, 300, 210, 220) + scr(v.sub, 320, 340, 96, { fill: GOLD, stroke: P.xred, sw: 12 });
      top += scr('Hora de comer!', 330, 1215, 70) + swipe(1300) + stk([['holly', 120, 1060, 100], ['star', 1000, 610, 30]]) + (IC.cake ? IC.cake(910, 1150, 190) : '');
      top += scr('Que delícia!', X(1) + 420, 1150, 90) + big('Mesa farta', X(2) + 700, 1150, 120, { fill: GOLD, maxW: 560 }) + stk([['cane', X(2) + 300, 220, 150, -20]]);
      top += scr('Hummm!', X(3) + 540, 1200, 130) + stk([['holly', X(3) + 960, 150, 110], ['spark', X(3) + 90, 1100, 26]]);
      top += big('Bolo', X(4) + 80, 180, 160, { anchor: 'start' }) + scr('de Natal', X(4) + 100, 300, 76, { anchor: 'start', fill: GOLD }) + scr('Docinhos', X(5) + 700, 300, 90) + stk([['bell', X(5) + 120, 1200, 90, 10]]);
      top += big('Feito com', X(6) + 540, 930, 120) + scr('carinho', X(6) + 540, 1065, 96, { fill: GOLD }) + stk([['heart', X(6) + 960, 1150, 50, 12], ['star', X(6) + 110, 1140, 32]]);
      top += scr('Partilhar', X(7) + 830, 230, 84, { maxW: 400 }) + big('é Natal', X(7) + 830, 370, 110, { fill: GOLD, maxW: 400 }) + scr('Lanche especial', X(8) + 740, 1000, 70, { maxW: 520 }) + stk([['holly', X(8) + 940, 1150, 100]]);
      top += closing(X(9), v, (IC.food ? IC.food(X(9) + 540, 1160, 170) : '') + stk([['holly', X(9) + 140, 1150, 110], ['cane', X(9) + 940, 1180, 140, 18]]));
      return { photos, bg: redBg(1605, { trail: { y: 1150, a: 120, l: 2200, p: 600 } }), top };
    });

    // ───── 6 · PRESENÇA ESPECIAL ─────
    panoT('carrossel06_presenca_especial', 'Presença especial · Prefeita Fátima Rezende e Secretária Elizaneide', FLD('Presença', 'especial', 'Muito obrigado!', 'Agradecemos a presença da Prefeita Fátima Rezende e da Secretária Elizaneide na nossa Festa de Natal.'), (v) => {
      const photos = [[160, 250, 760, 760, -2],
        [X(1) + 80, 160, 1100, 760, -2], [X(2) + 380, 300, 620, 760, 4],
        [X(3) + 100, 160, 600, 760, -4], [X(3) + 540, 460, 480, 620, 5],
        [X(4) + 60, 300, 640, 760, -4], [X(4) + 640, 160, 1100, 760, 2],
        [X(6) + 120, 140, 840, 640, 3], [X(6) + 520, 700, 480, 420, -5],
        [X(7) + 100, 200, 760, 900, -3], [X(7) + 800, 300, 720, 560, 4], [X(8) + 480, 560, 540, 620, -4]];
      let top = `<path d="M0 44H${W}M0 1306H${W}" stroke="${GOLD}" stroke-width="3" opacity="0.8"/>` + label('Creche CRIA Gilmar Ribeiro', { x: 540, cy: 130 }) + big(v.title, 540, 1130, 160, { fill: GOLD, maxW: 960 }) + scr(v.sub, 560, 1225, 90, { stroke: P.xred, sw: 12 }) + swipe(1272);
      top += stk([['star', 100, 260, 36], ['star', 980, 1010, 30, 12], ['gspark', 990, 230, 26], ['spark', 80, 1000, 22]]);
      const plate = (x, y, role, name, a) => scr(role, x, y, 84, { anchor: a }) + big(name, x, y + 112, 112, { anchor: a, fill: GOLD, maxW: 900 });
      top += plate(X(1) + 90, 1060, 'Prefeita', 'Fátima Rezende', 'start') + scr('Presença que inspira', X(2) + 540, 1190, 70) + stk([['star', X(2) + 160, 1100, 30]]);
      top += big('Juntos pela', X(3) + 540, 1160, 100) + scr('educação', X(3) + 540, 1265, 86, { fill: GOLD });
      top += scr('Com carinho', X(4) + 860, 1120, 66, { maxW: 360 }) + plate(X(5) + 1000, 1060, 'Secretária', 'Elizaneide', 'end') + stk([['star', X(5) + 100, 1150, 30]]);
      top += scr('Visitas que', X(6) + 90, 900, 66, { anchor: 'start', maxW: 400 }) + big('alegram a festa', X(6) + 90, 1010, 84, { anchor: 'start', fill: GOLD, maxW: 400 });
      top += scr('Uma tarde', X(8) + 760, 230, 84, { maxW: 480 }) + big('inesquecível', X(8) + 760, 360, 92, { fill: GOLD, maxW: 480 }) + stk([['holly', X(7) + 960, 1180, 110]]);
      top += closing(X(9), v, stk([['star', X(9) + 460, 1160, 22], ['star', X(9) + 540, 1160, 32], ['star', X(9) + 620, 1160, 22]]));
      return { photos, bg: redBg(1606), top };
    });
  })();

  // ═════════════════════════ 08 CAPAS DE REELS ═════════════════════════
  const REELS_T = ['Festa de Natal', 'Decoração', 'Fala, família!', 'Bastidores', 'Melhores momentos', 'Mensagem da direção', 'Nossos pequenos', 'Apresentações', 'Professores'];
  const reelsVariants = REELS_T.map(t => ({ suffix: K.slug(t), values: { title: t } }));
  add({ id: 'reels01_faixa', cat: 'reels', name: 'Capa reels · faixa central', w: 1080, h: 1920, slots: [{ x: 0, y: 0, w: 1080, h: 1920 }], fields: [{ k: 'title', label: 'Título', def: 'Festa de Natal' }], variants: reelsVariants,
    svg: (v) => { const t = v && v.title != null ? v.title : 'Festa de Natal';
      return `<rect x="0" y="1060" width="1080" height="300" fill="${P.xred}" opacity="0.94"/>` + `<path d="M0 1060H1080M0 1360H1080" stroke="#fff" stroke-width="8"/>` + T(t, { x: 540, cy: 1200, size: 150, font: 'memo', fill: '#fff', upper: true, maxW: 960 }) + K.santaHat(150, 1060, 170, -18) + K.holly(960, 1065, 90) + K.mark(330, 1400, 50, '#fff'); } });
  add({ id: 'reels02_etiquetas', cat: 'reels', name: 'Capa reels · etiquetas CRIA', w: 1080, h: 1920, slots: [{ x: 0, y: 0, w: 1080, h: 1920 }], fields: [{ k: 'title', label: 'Título', def: 'Festa de Natal' }], variants: reelsVariants,
    svg: (v) => { const t = v && v.title != null ? v.title : 'Festa de Natal'; return `<rect y="1240" width="1080" height="680" fill="url(#rg)"/><defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.45"/></linearGradient></defs>` + criaStack(540, 1180, { top: 'Creche Gilmar Ribeiro', main: t, scale: 1.25, maxW: 900 }); } });
  add({ id: 'reels03_bola', cat: 'reels', name: 'Capa reels · bola de Natal', w: 1080, h: 1920, slots: [{ x: 140, y: 420, w: 800, h: 800, shape: 'circle' }], fields: [{ k: 'title', label: 'Título', def: 'Festa de Natal' }], variants: reelsVariants,
    svg: (v) => { const t = v && v.title != null ? v.title : 'Festa de Natal';
      return K.withHoles(1080, 1920, [K.circPath(540, 820, 400)], K.bgFill(1080, 1920, 'red', 501) + K.snowHills(1080, 1720, 1920, 51)) + `<circle cx="540" cy="820" r="408" fill="none" stroke="${P.gold}" stroke-width="20"/>` + rr(460, 380, 160, 70, 12, P.gold) + K.bow(540, 372, 110, P.pine) + `<path d="M540 0V376" stroke="${P.gold}" stroke-width="8"/>` + T(t, { x: 540, cy: 1360, size: 130, font: 'memo', fill: '#fff', upper: true, maxW: 940 }) + footerMark(1080, 1920, '#fff', 1500); } });
  add({ id: 'reels04_script', cat: 'reels', name: 'Capa reels · título manuscrito', w: 1080, h: 1920, slots: [{ x: 0, y: 0, w: 1080, h: 1920 }], fields: [{ k: 'title', label: 'Título', def: 'Festa de Natal' }], variants: reelsVariants,
    svg: (v) => { const t = v && v.title != null ? v.title : 'Festa de Natal'; return `<defs><linearGradient id="rg4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.xredD}" stop-opacity="0"/><stop offset="1" stop-color="${P.xredD}" stop-opacity="0.9"/></linearGradient></defs><rect y="900" width="1080" height="1020" fill="url(#rg4)"/>` + T(t, { x: 540, cy: 1230, size: 150, font: 'script', fill: '#fff', maxW: 960 }) + K.mark(330, 1380, 50, '#fff') + K.lights(-20, 40, 1100, 40, 16, 34, { size: 22, wire: '#2A2F3A' }); } });

  // ═════════════════════════ 09 STICKERS DE TEXTO ═════════════════════════
  const STK = [
    ['Feliz Natal', 'script', P.xred], ['Festa de Natal', 'tag', P.xred], ['Decoração', 'tag', P.green], ['Bastidores', 'tag', P.purple], ['Ao vivo', 'live', P.xred], ['Agora', 'live', P.orange],
    ['Momentos especiais', 'tag', P.blue], ['Nossa família CRIA', 'tag', P.orange], ['Chegou o Papai Noel!', 'tag', P.xred], ['Hoje tem festa!', 'tag', P.pink], ['Vem ver!', 'tag', P.teal],
    ['Que fofura!', 'tag', P.pink], ['Apresentação', 'tag', P.purple], ['Obrigado, famílias!', 'tag', P.green], ['Natal 2026', 'tag', P.pine], ['Espírito natalino', 'script', P.pine],
    ['Ho Ho Ho!', 'tag', P.xred], ['Fala, família!', 'tag', P.orange], ['Professores', 'tag', P.blue], ['Direção', 'tag', P.purple], ['Arraste para o lado', 'arrow', P.xred], ['Toque para ver mais', 'arrow', P.blue],
  ];
  STK.forEach(([txt, kind, col], i) => add({
    id: 'texto' + String(i + 1).padStart(2, '0') + '_' + K.slug(txt), cat: 'text', name: 'Sticker · ' + txt, w: 1080, h: 600, trim: true, up: 2,
    fields: [{ k: 'title', label: 'Texto', def: txt }],
    svg: (v) => {
      const t = v && v.title != null ? v.title : txt;
      if (kind === 'script') return T(t, { x: 540, cy: 300, size: 170, font: 'script', fill: col, stroke: '#fff', sw: 26, maxW: 980 }) + sparkle(110, 160, 34, P.gold) + sparkle(980, 420, 26, P.gold) + star(960, 170, 26, P.yellow, 0, true);
      if (kind === 'live') { const tw = K.textW(t.toLocaleUpperCase('pt-BR'), 'memo', 110, 0.02); const w = tw + 160, h = 124, x = 540 - w / 2, y = 300 - h / 2;
        return rr(x - 10, y - 10, w + 20, h + 32, 40, '#fff') + rr(x, y + 12, w, h, 30, K.shade(col, -0.28)) + rr(x, y, w, h, 30, col) + `<circle cx="${x + 62}" cy="300" r="22" fill="#fff"/><circle cx="${x + 62}" cy="300" r="34" fill="none" stroke="#fff" stroke-width="5" opacity="0.5"/>` + T(t, { x: x + 106, cy: 300, size: 110, font: 'memo', fill: '#fff', anchor: 'start', upper: true, ls: 0.02 }) + K.santaHat(x + 40, y - 30, 120, -24); }
      if (kind === 'arrow') return tag(540, 260, t, { size: 84, fill: col, border: 10 }) + `<path d="M380 400Q540 470 700 400" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M380 400Q540 470 700 400" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M672 372L708 398L676 430" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      const tw = K.tagW(t, { size: 120 });
      return tag(540, 300, t, { size: 120, fill: col, border: 10, rot: -2 }) + star(540 - tw / 2 - 10, 220, 40, P.yellow, -14, true) + heart(540 + tw / 2 + 10, 380, 70, P.pink, 14, true) + snowflake(540 + tw / 2 - 30, 200, 22, '#fff', 6);
    },
  }));

  // ═════════════════════════ 10 ELEMENTOS ═════════════════════════
  const ELS = [
    ['gorro_papai_noel', () => K.santaHat(300, 380, 360, -10)],
    ['arvore_de_natal', () => K.tree(300, 560, 520, { seed: 5 })],
    ['arvore_com_neve', () => K.tree(300, 560, 520, { seed: 6, snow: true, col: '#2C9A4E' })],
    ['presente_vermelho', () => K.gift(150, 200, 300, P.xred, P.gold)],
    ['presente_azul', () => K.gift(150, 200, 300, P.blue, P.yellow)],
    ['presente_verde', () => K.gift(150, 200, 300, P.green, P.red)],
    ['presente_laranja', () => K.gift(150, 200, 300, P.orange, P.purple)],
    ['pilha_de_presentes', () => K.gift(60, 330, 250, P.xred, P.gold) + K.gift(300, 370, 220, P.blue, P.yellow) + K.gift(190, 120, 200, P.green, P.red)],
    ['bola_vermelha', () => K.ornament(300, 330, 200, P.red, { string: 120 })],
    ['bola_azul', () => K.ornament(300, 330, 200, P.blue, { string: 120 })],
    ['bola_verde', () => K.ornament(300, 330, 200, P.green, { string: 120 })],
    ['bola_dourada', () => K.ornament(300, 330, 200, P.gold, { string: 120 })],
    ['bola_laranja', () => K.ornament(300, 330, 200, P.orange, { string: 120 })],
    ['trio_de_bolas', () => K.ornament(160, 380, 120, P.red, { string: 300 }) + K.ornament(300, 280, 110, P.gold, { string: 180 }) + K.ornament(440, 400, 120, P.blue, { string: 320 })],
    ['bengala_doce', () => K.candyCane(220, 80, 440, -10)],
    ['sinos', () => K.bells(300, 300, 280)],
    ['azevinho', () => K.holly(300, 300, 380)],
    ['laco_vermelho', () => K.bow(300, 280, 420, P.xred)],
    ['laco_dourado', () => K.bow(300, 280, 420, P.gold)],
    ['estrela_amarela', () => star(300, 300, 220, P.yellow, 0, true)],
    ['estrela_dourada', () => star(300, 300, 220, P.gold, 0, true)],
    ['estrela_azul_cria', () => star(300, 300, 220, P.teal, 12, true)],
    ['coracao_rosa_cria', () => heart(300, 300, 440, P.pink, -8, true)],
    ['coracao_vermelho', () => heart(300, 300, 440, P.xred, 8, true)],
    ['floco_de_neve_branco', () => snowflake(300, 300, 240, '#fff', 30)],
    ['floco_de_neve_azul', () => snowflake(300, 300, 240, P.blue, 30)],
    ['brilhos', () => sparkle(220, 240, 150, P.gold) + sparkle(420, 400, 90, P.gold) + sparkle(430, 160, 60, '#fff')],
    ['varal_de_luzes', () => K.lights(20, 60, 1060, 60, 14, 60, { size: 34, wire: '#2A2F3A' }), 1080],
    ['varal_de_luzes_curto', () => K.lights(20, 80, 580, 80, 8, 40, { size: 30, wire: '#2A2F3A' })],
    ['guirlanda_faixa', () => K.garland([[30, 120], [1050, 120]], { th: 60, seed: 8 }) + K.bow(540, 120, 160, P.xred), 1080],
    ['guirlanda_redonda', () => { const pts = []; for (let a = 0; a <= 360; a += 6) pts.push([300 + Math.cos(a * Math.PI / 180) * 200, 300 + Math.sin(a * Math.PI / 180) * 200]); return K.garland(pts, { th: 70, seed: 2 }) + K.bow(300, 500, 200, P.xred); }],
    ['neve_rodape', () => K.snowHills(1080, 80, 300, 3), 1080],
    ['neve_topo_placa', () => K.snowCap(60, 150, 960, 70, 5), 1080],
    ['confete_cria', () => K.confetti(1080, 600, 60, 7), 1080],
    ['meia_de_natal', () => `<g transform="translate(180 80)"><path d="M60 0H230V300C230 360 190 400 130 400H50C0 400-20 330 30 310L60 300Z" fill="${P.xred}"/>${rr(40, 0, 210, 80, 30, '#fff')}<path d="M70 200H230" stroke="${P.gold}" stroke-width="20"/>${star(150, 290, 30, P.gold)}</g>`],
    ['biscoito_boneco', () => `<g transform="translate(300 300)"><circle cx="0" cy="-200" r="72" fill="#C98448"/><path d="M-60-120h120c90 0 120 30 120 60s-40 40-90 40c30 90 60 150 40 190s-60 10-90-70h-80c-30 80-70 110-90 70s10-100 40-190c-50 0-90-10-90-40s30-60 120-60Z" fill="#C98448"/><circle cx="-24" cy="-210" r="12" fill="${P.ink}"/><circle cx="24" cy="-210" r="12" fill="${P.ink}"/><path d="M-30-180Q0-160 30-180" stroke="${P.ink}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="0" cy="-60" r="14" fill="${P.red}"/><circle cx="0" cy="-10" r="14" fill="${P.green}"/><circle cx="0" cy="40" r="14" fill="${P.blue}"/><path d="M-150-100q20 20 40 0M110-100q20 20 40 0" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/></g>`],
    ['boneco_de_neve', () => `<g><circle cx="300" cy="430" r="150" fill="#fff" stroke="#DCE6F2" stroke-width="8"/><circle cx="300" cy="220" r="100" fill="#fff" stroke="#DCE6F2" stroke-width="8"/><path d="M300 225L380 245L300 250Z" fill="${P.orange}"/><circle cx="268" cy="200" r="11" fill="${P.ink}"/><circle cx="328" cy="200" r="11" fill="${P.ink}"/>${rr(205, 290, 190, 34, 16, P.xred)}${rr(330, 300, 36, 110, 14, P.xred)}<circle cx="300" cy="400" r="12" fill="${P.ink}"/><circle cx="300" cy="450" r="12" fill="${P.ink}"/>${K.santaHat(300, 140, 210, -8)}</g>`],
    ['balao_de_fala', () => `<path d="M80 80H520A40 40 0 0 1 560 120V380A40 40 0 0 1 520 420H220L120 520L150 420H80A40 40 0 0 1 40 380V120A40 40 0 0 1 80 80Z" fill="#fff" stroke="${P.xred}" stroke-width="14"/>` + K.santaHat(110, 90, 150, -24)],
  ];
  ELS.forEach(([n, fn, w]) => add({ id: 'el_' + n, cat: 'el', name: 'Elemento · ' + n.replace(/_/g, ' '), w: w || 600, h: 600, trim: true, up: 2, svg: fn }));

  // ═════════════════════════ 11 CAPAS DE DESTAQUE ═════════════════════════
  const HL = [['Natal', 'tree', P.xred], ['Festa', 'gift', P.blue], ['Decoração', 'orn', P.green], ['Família', 'heart', P.orange], ['Equipe', 'star', P.purple], ['Papai Noel', 'hat', P.xred]];
  HL.forEach(([t, ic, col]) => add({ id: 'destaque_' + K.slug(t), cat: 'hl', name: 'Capa de destaque · ' + t, w: 1080, h: 1080,
    svg: () => {
      let s = `<rect width="1080" height="1080" fill="${col}"/>` + K.pattern(1080, 1080, 'snowflakes', 3, '#fff', 0.12) + `<circle cx="540" cy="540" r="380" fill="#fff"/>`;
      const icons = { tree: () => K.tree(540, 720, 400, { seed: 4 }), gift: () => K.gift(400, 360, 280, P.blue, P.yellow), orn: () => K.ornament(540, 560, 170, P.green, { string: 60 }), heart: () => heart(540, 520, 380, P.orange, 0, true), star: () => star(540, 530, 190, P.purple, 0, true), hat: () => K.santaHat(520, 640, 380, -8) };
      s += icons[ic]();
      return s;
    } }));

})(typeof window !== 'undefined' ? window : globalThis);
