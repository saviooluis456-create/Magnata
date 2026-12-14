/* Magnata — estado do jogo, tempo, moeda, mercados e banco de pessoas */
'use strict';
const E = window.E = {};
let G = null; // estado global do jogo
E.SAVE_VERSION = 3;

// ---------- tempo ----------
E.year = (t = G.t) => 1950 + Math.floor(t / 52);
E.week = (t = G.t) => ((t % 52) + 52) % 52;
E.tOf = (y, w) => (y - 1950) * 52 + w;
E.dateOf = t => new Date(E.year(t), 0, 1 + E.week(t) * 7 + 3); // quinta-feira da semana
E.fmtDate = t => { const d = E.dateOf(t); return `${d.getDate()} ${U.MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
E.fmtMonth = t => { const d = E.dateOf(t); return `${U.MONTHS[d.getMonth()]}/${d.getFullYear()}`; };
E.monthOf = t => E.dateOf(t).getMonth();

// ---------- economia ----------
E.cpi = y => U.interp(D.CPI, y);
E.real = (usd2025, y = E.year()) => usd2025 * E.cpi(y); // dólares de 2025 -> nominais do ano
E.fx = (c, y = E.year()) => U.interp(D.COUNTRIES[c].fx, y);
E.home = () => D.COUNTRIES[G.country];
// formata valor interno (US$ nominal) na moeda do país-sede
E.money = (usd, o = {}) => {
  const c = o.country || (G ? G.country : 'US');
  const C = D.COUNTRIES[c];
  const v = usd * E.fx(c, o.year || (G ? E.year() : 2025));
  if (o.full) return C.sym + ' ' + U.num(v);
  return (v < 0 ? '−' : '') + C.sym + ' ' + U.compact(Math.abs(v));
};
E.usd = usd => 'US$ ' + U.compact(usd);
E.ticketUSD = (c, y) => U.interp([[1950, .46], [1955, .5], [1960, .69], [1965, 1.01], [1970, 1.55], [1975, 2.05], [1980, 2.69], [1985, 3.55], [1990, 4.22], [1995, 4.35], [2000, 5.39], [2005, 6.41], [2010, 7.89], [2012, 7.96], [2015, 8.43], [2019, 9.16], [2022, 10.53], [2023, 10.94], [2024, 11.31], [2025, 11.31], [2026, 11.6], [2040, 15]], y) * U.interp(D.COUNTRIES[c].tkRatio, y);
E.admissions = (c, y) => U.interp(D.COUNTRIES[c].adm, y) * 1e6;
E.intlRatio = y => U.interp([[1950, 1.0], [1990, 1.2], [2000, 1.6], [2010, 2.1], [2019, 2.6], [2025, 2.4], [2040, 2.5]], y);
// mercado anual de bilheteria (US$ nominal) por território
E.boxMarket = (terr, y) => {
  if (D.COUNTRIES[terr]) return E.admissions(terr, y) * E.ticketUSD(terr, y);
  const T = D.TERRITORIES.find(x => x.id === terr);
  if (!T) return 0;
  if ((T.from && y < T.from) || (T.to && y > T.to)) return 0;
  let s = T.share; if (terr === 'CN') s = U.interp([[1994, .01], [2005, .03], [2010, .07], [2015, .17], [2019, .2], [2023, .17], [2026, .15]], y);
  return E.boxMarket('US', y) * E.intlRatio(y) * s;
};
E.screensTotal = (c, y) => U.interp(D.COUNTRIES[c].screens, y);
E.maxWide = (c, y) => Math.round(E.screensTotal(c, y) * D.COUNTRIES[c].wideFrac * (y < 1975 ? .55 : y < 1990 ? .8 : 1));
E.tvHH = (c, y) => U.interp(D.COUNTRIES[c].tvHH, y) * 1e6;
E.mainHH = (c, y) => U.interp(D.COUNTRIES[c].mainHH, y) * 1e6;
E.hasTV = (c, y) => y >= D.COUNTRIES[c].tv && U.interp(D.COUNTRIES[c].tvHH, y) > 0;
E.seasonality = w => U.interp([[0, 1.15], [2, .85], [6, .9], [10, .95], [14, 1.0], [20, 1.15], [26, 1.25], [31, 1.15], [35, .82], [40, .9], [46, 1.1], [50, 1.3], [52, 1.2]], w);

// ---------- pessoas ----------
const ROLE_NAMES = { A: 'Atuação', D: 'Direção', W: 'Roteiro', N: 'Autoria de novela', P: 'Produção', C: 'Música', F: 'Fotografia', E: 'Montagem', R: 'Direção de arte', O: 'Figurino', V: 'Efeitos visuais', M: 'Maquiagem', H: 'Apresentação', J: 'Jornalismo', X: 'Executivo', I: 'Influenciador' };
E.ROLE_NAMES = ROLE_NAMES;
const ROLE_BITS = 'ADWNPCFEROVMHJXI';
const GEN_COUNTRIES = ['BR', 'US', 'UK', 'MX', 'FR', 'KR', 'IT', 'PT'];
const GEN_WEIGHTS = [.17, .30, .11, .10, .11, .08, .08, .05];
const GENRE_IDS = D.GENRES.map(g => g.id);
const TV_TAGS = ['novela', 'auditorio', 'jornal', 'reality', 'talk', 'infantil', 'humor'];
E.ALL_TAGS = GENRE_IDS.concat(TV_TAGS);
E.TAG_NAMES = Object.assign(Object.fromEntries(D.GENRES.map(g => [g.id, g.name])), { novela: 'Novela', auditorio: 'Auditório', jornal: 'Jornalismo', reality: 'Reality', talk: 'Talk show', infantil: 'Infantil', humor: 'Humor' });

const PDB = E.PDB = { real: [], realById: {}, n: 0, ready: false };
const GEN_N = 200000;

E.initPeople = () => {
  if (PDB.ready) return;
  PDB.real = D.PEOPLE_RAW.trim().split('\n').filter(Boolean).map((l, i) => {
    const [name, g, c, by, dy, roles, fame, talent, genres, debut] = l.split('|');
    const p = { id: 'r' + i, real: true, name, g, c, by: +by, dy: +dy || 0, roles, fame: +fame, talent: +talent, genres: genres.split(','), debut: +debut || (+by + 22) };
    p.spark = U.hashStr(p.id) % 30 + 60;
    return p;
  });
  PDB.real.forEach(p => { PDB.realById[p.id] = p; });
  // banco virtual (structure-of-arrays)
  const n = GEN_N;
  const A = PDB.arr = {
    c: new Uint8Array(n), g: new Uint8Array(n), by: new Uint16Array(n), roles: new Uint16Array(n),
    fame: new Uint8Array(n), talent: new Uint8Array(n), spark: new Uint8Array(n), g1: new Uint8Array(n), g2: new Uint8Array(n),
    fi: new Uint8Array(n), si: new Uint8Array(n), si2: new Uint8Array(n), dage: new Uint8Array(n)
  };
  const rnd = U.mulberry32(20261214);
  const roleTable = [['A', .46], ['D', .07], ['W', .09], ['N', .02], ['P', .07], ['C', .04], ['F', .05], ['E', .05], ['R', .04], ['O', .03], ['V', .03], ['M', .02], ['H', .03], ['J', .03], ['I', .01]];
  const cum = []; let acc = 0; roleTable.forEach(([r, w]) => { acc += w; cum.push([r, acc]); });
  const cw = []; acc = 0; GEN_WEIGHTS.forEach(w => { acc += w; cw.push(acc); });
  for (let i = 0; i < n; i++) {
    let u = rnd(); let ci = 0; while (ci < cw.length - 1 && u > cw[ci]) ci++;
    A.c[i] = ci;
    A.g[i] = rnd() < .5 ? 0 : 1;
    A.by[i] = 1885 + Math.floor(rnd() * 130);
    u = rnd() * acc; let r = 'A'; for (const [rr, cv] of cum) { if (u <= cv) { r = rr; break; } }
    if (r === 'N' && !['BR', 'MX', 'PT', 'KR'].includes(GEN_COUNTRIES[ci])) r = 'W';
    let bits = 1 << ROLE_BITS.indexOf(r);
    if (r === 'A' && rnd() < .05) bits |= 1 << ROLE_BITS.indexOf('D');
    if (r === 'W' && rnd() < .15) bits |= 1 << ROLE_BITS.indexOf('D');
    if (r === 'D' && rnd() < .3) bits |= 1 << ROLE_BITS.indexOf('W');
    if (r === 'H' && rnd() < .2) bits |= 1 << ROLE_BITS.indexOf('A');
    A.roles[i] = bits;
    // talento ~ Normal(50,15); fama ~ Pareto (0,5% com 5 estrelas)
    let z = 0; for (let k = 0; k < 6; k++) z += rnd(); z = (z - 3) / Math.sqrt(.5);
    A.talent[i] = Math.max(5, Math.min(97, Math.round(50 + 15 * z)));
    A.fame[i] = Math.max(1, Math.min(93, Math.round(4 + 8 * (Math.pow(Math.max(1e-6, rnd()), -0.45) - 1))));
    // faísca ~ Beta(2,5) com 3% de "joias"
    let sp = Math.min(rnd(), rnd(), rnd()) * 100 * 1.4; if (rnd() < .03) sp = 85 + rnd() * 15;
    A.spark[i] = Math.min(100, Math.round(sp));
    const gl = (r === 'N') ? 20 : Math.floor(rnd() * GENRE_IDS.length);
    A.g1[i] = (r === 'H' || r === 'J') ? 20 + Math.floor(rnd() * 7) : gl;
    A.g2[i] = Math.floor(rnd() * GENRE_IDS.length);
    const nm = D.NAMES[GEN_COUNTRIES[ci]];
    A.fi[i] = Math.floor(rnd() * (A.g[i] ? nm.f.length : nm.m.length));
    A.si[i] = Math.floor(rnd() * nm.s.length);
    A.si2[i] = rnd() < .35 ? 1 + Math.floor(rnd() * (nm.s.length - 1)) : 0;
    A.dage[i] = 66 + Math.floor(rnd() * 30);
  }
  PDB.n = n; PDB.ready = true;
};

function genPerson(i) {
  const A = PDB.arr, c = GEN_COUNTRIES[A.c[i]], nm = D.NAMES[c];
  const first = A.g[i] ? nm.f[A.fi[i] % nm.f.length] : nm.m[A.fi[i] % nm.m.length];
  const s1 = nm.s[A.si[i]], s2 = A.si2[i] ? nm.s[(A.si[i] + A.si2[i]) % nm.s.length] : '';
  let name;
  if (c === 'KR') name = s1 + ' ' + first;
  else if (c === 'MX' && s2) name = first + ' ' + s1 + ' ' + s2;
  else name = first + ' ' + (s2 && (c === 'BR' || c === 'PT') ? s2 + ' ' : '') + s1;
  let roles = ''; for (let b = 0; b < ROLE_BITS.length; b++) if (A.roles[i] & (1 << b)) roles += ROLE_BITS[b];
  const g1 = A.g1[i] < 20 ? GENRE_IDS[A.g1[i]] : TV_TAGS[(A.g1[i] - 20) % TV_TAGS.length];
  const genres = [g1]; if (GENRE_IDS[A.g2[i]] !== g1) genres.push(GENRE_IDS[A.g2[i]]);
  if (roles.includes('N') && genres[0] !== 'novela') genres.unshift('novela');
  const by = A.by[i];
  return { id: 'g' + i, real: false, name, g: A.g[i] ? 'f' : 'm', c, by, dy: 0, deathAge: A.dage[i], roles, fame: A.fame[i], talent: A.talent[i], spark: A.spark[i], genres, debut: by + (roles.includes('A') ? 20 : 26) };
}
E.person = id => {
  if (!id) return null;
  if (id[0] === 'r') return PDB.realById[id] || null;
  if (id[0] === 'g') { const i = +id.slice(1); if (i >= 0 && i < PDB.n) return genPerson(i); }
  if (G && G.custom && G.custom[id]) return G.custom[id];
  return null;
};
E.po = id => (G.po[id] || (G.po[id] = {}));
E.poGet = id => G.po[id] || {};

E.isDead = (p, y = E.year()) => {
  if (p.dy && y > p.dy) return true;
  if (p.dy && y === p.dy && E.week() > 30) return true;
  const o = E.poGet(p.id); if (o.dead && y >= o.dead) return true;
  if (!p.dy) {
    const dAge = p.deathAge || (82 + U.hashStr(p.id) % 18);
    const limit = p.real ? Math.max(2027, p.by + dAge) : p.by + dAge;
    if (y > limit) return true;
  }
  return false;
};
E.age = (p, y = E.year()) => y - p.by;
// curva de carreira
E.fameNow = (p, y = E.year()) => {
  const o = E.poGet(p.id); const age = y - p.by;
  let f;
  if (y < p.debut) f = Math.min(p.fame, 6 + (p.fame * .08));
  else {
    const s = y - p.debut;
    f = p.fame * Math.min(1, .3 + s / 11);
    if (age > 66) f *= Math.max(.35, 1 - (age - 66) * .018);
  }
  f += (o.fameB || 0);
  return U.clamp(Math.round(f), 1, 100);
};
E.talentNow = (p, y = E.year()) => {
  const o = E.poGet(p.id); const age = y - p.by;
  let t = p.talent;
  if (age < 30) t *= .72 + .28 * U.clamp((age - 14) / 16, 0, 1);
  if (y < p.debut && p.real) t *= .9;
  t += (o.talB || 0);
  return U.clamp(Math.round(t), 3, 100);
};
// estimativa visível do talento (com ruído determinístico para quem você nunca contratou)
E.talentSeen = p => {
  const t = E.talentNow(p); const o = E.poGet(p.id);
  if (o.worked) return t;
  const noise = (U.hashStr(p.id + 'n') % 17) - 8;
  return U.clamp(t + noise, 1, 100);
};
E.stars = v => v >= 85 ? 5 : v >= 68 ? 4 : v >= 48 ? 3 : v >= 28 ? 2 : 1;
E.starStr = v => '★'.repeat(E.stars(v)) + '☆'.repeat(5 - E.stars(v));
E.genreFit = (p, genre) => {
  const i = p.genres.indexOf(genre); if (i === 0) return 1; if (i === 1) return .85; if (i === 2) return .75; if (i > 2) return .7;
  return .55;
};
const WAGE = { US: 1, UK: .8, FR: .7, IT: .6, KR: .5, BR: .3, MX: .3, PT: .28, CA: .8, AU: .8, IE: .7, ES: .55, DE: .7, AR: .25, JP: .6, CN: .5, HK: .6, IN: .3 };
// cachê em US$ nominal. kind: film | ep | chapter | month | season
E.fee = (p, kind, role, y = E.year()) => {
  const f = E.fameNow(p, y) / 100, f4 = Math.pow(f, 3.6);
  const w = .25 + .75 * (WAGE[p.c] ?? .5);
  let lo, hi;
  role = role || p.roles[0];
  const crew = 'FEROVM'.includes(role);
  if (kind === 'film') {
    if (role === 'A') { lo = .08; hi = 25; } else if (role === 'D') { lo = .15; hi = 20; } else if (role === 'W' || role === 'N') { lo = .1; hi = 5; }
    else if (role === 'P') { lo = .1; hi = 5; } else if (role === 'C') { lo = .05; hi = 3; } else if (crew) { lo = .05; hi = 1.5; } else { lo = .05; hi = 3; }
  } else if (kind === 'ep') {
    if (role === 'A') { lo = .012; hi = 2; } else if (role === 'D') { lo = .03; hi = .45; } else if (role === 'W' || role === 'N') { lo = .02; hi = .35; }
    else if (role === 'H') { lo = .006; hi = .6; } else if (role === 'J') { lo = .003; hi = .1; } else if (crew) { lo = .008; hi = .12; } else { lo = .01; hi = .3; }
  } else { // chapter (novela/programa diário)
    if (role === 'A') { lo = .0012; hi = .045; } else if (role === 'H') { lo = .002; hi = .25; } else if (role === 'J') { lo = .001; hi = .04; }
    else if (role === 'N' || role === 'W') { lo = .002; hi = .04; } else if (role === 'D') { lo = .002; hi = .03; } else { lo = .0008; hi = .01; }
  }
  return E.real((lo + (hi - lo) * f4) * 1e6 * w, y);
};
E.isAvailable = (p, t = G.t, untilT) => {
  if (!p) return false;
  const y = E.year(t);
  if (E.isDead(p, y)) return false;
  const age = y - p.by;
  if (age < (p.roles.includes('A') ? 7 : 18)) return false;
  const o = E.poGet(p.id);
  if (o.busyUntil && o.busyUntil > t) return false;
  if (o.rival && o.rival > t) return false;
  return true;
};
E.flagOf = c => (D.COUNTRIES[c] && D.COUNTRIES[c].flag) || ({ CA: '🇨🇦', AU: '🇦🇺', IE: '🇮🇪', ES: '🇪🇸', AR: '🇦🇷', DE: '🇩🇪', AT: '🇦🇹', SE: '🇸🇪', DK: '🇩🇰', NO: '🇳🇴', NZ: '🇳🇿', CL: '🇨🇱', CU: '🇨🇺', TW: '🇹🇼', MY: '🇲🇾', KE: '🇰🇪', PL: '🇵🇱', HU: '🇭🇺', NL: '🇳🇱', IS: '🇮🇸', JP: '🇯🇵', CN: '🇨🇳', HK: '🇭🇰', IN: '🇮🇳', GT: '🇬🇹', UY: '🇺🇾', RO: '🇷🇴', UA: '🇺🇦', BE: '🇧🇪' }[c] || '🌐');

// busca de pessoas: {role, country, gender, genre, minFame, q, sort, limit, onlyAvailable, real}
E.searchPeople = (o) => {
  const y = E.year(); const out = [];
  const roleBit = o.role ? (1 << ROLE_BITS.indexOf(o.role)) : 0;
  const q = o.q ? U.slug(o.q) : '';
  const consider = (p) => {
    if (o.role && !p.roles.includes(o.role) && !(o.role === 'W' && p.roles.includes('N')) && !(o.role === 'N' && p.roles.includes('W') && o.allowW)) return;
    if (o.country && p.c !== o.country) return;
    if (o.gender && p.g !== o.gender) return;
    if (q && !U.slug(p.name).includes(q)) return;
    if (o.onlyAvailable !== false && !E.isAvailable(p, G.t)) return;
    if (o.onlyAvailable === false && E.isDead(p, y)) return;
    const age = y - p.by; if (age < 7) return;
    if (o.genre && o.strictGenre && !p.genres.includes(o.genre)) return;
    const fame = E.fameNow(p, y);
    if (o.minFame && fame < o.minFame) return;
    out.push({ p, fame });
  };
  if (o.real !== false) PDB.real.forEach(consider);
  if (o.real !== true && !q) {
    const A = PDB.arr; const ci = o.country ? GEN_COUNTRIES.indexOf(o.country) : -1;
    if (o.country && ci < 0) { /* países sem banco virtual */ }
    else for (let i = 0; i < PDB.n; i++) {
      if (roleBit && !(A.roles[i] & roleBit)) continue;
      if (ci >= 0 && A.c[i] !== ci) continue;
      const age = y - A.by[i]; if (age < 16 || age > 85) continue;
      if (o.gender && (A.g[i] ? 'f' : 'm') !== o.gender) continue;
      if (o.minFame && A.fame[i] < o.minFame * .6) continue;
      if (o.fast && out.length > 4000) break;
      consider(genPerson(i));
    }
  } else if (o.real !== true && q) {
    // busca por nome no banco virtual (limitada para desempenho)
    const A = PDB.arr; let found = 0;
    for (let i = 0; i < PDB.n && found < 60; i++) {
      if (roleBit && !(A.roles[i] & roleBit)) continue;
      const p = genPerson(i); if (U.slug(p.name).includes(q)) { const before = out.length; consider(p); if (out.length > before) found++; }
    }
  }
  if (G.custom) Object.values(G.custom).forEach(consider);
  const score = o.score || (x => x.fame);
  out.sort((a, b) => score(b) - score(a));
  return out.slice(0, o.limit || 60).map(x => x.p);
};
E.countByRole = () => {
  const A = PDB.arr; const counts = {};
  for (const ch of ROLE_BITS) counts[ch] = 0;
  for (let i = 0; i < PDB.n; i++) for (let b = 0; b < ROLE_BITS.length; b++) if (A.roles[i] & (1 << b)) counts[ROLE_BITS[b]]++;
  PDB.real.forEach(p => { for (const ch of p.roles) counts[ch] = (counts[ch] || 0) + 1; });
  return counts;
};

// ---------- novo jogo ----------
E.newGame = (o) => {
  E.initPeople();
  const seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0;
  U.seed(seed);
  const C = D.COUNTRIES[o.country];
  G = window.G = {
    v: E.SAVE_VERSION, seed, rs: seed, created: Date.now(), playMs: 0,
    company: { name: o.name || 'Magnata Studios', color: o.color || '#7C5CFF', emblem: o.emblem || 'star', font: o.font || 'bebas', founder: o.founder || 'Você' },
    mode: o.mode, country: o.country, startYear: o.year, t: E.tOf(o.year, 0),
    cash: 0, debt: 0, reputation: o.mode === 'author' ? 15 : 12, repAbroad: 4,
    projects: [], po: {}, custom: {},
    news: [], inbox: [], history: { cash: [], rev: [], weekly: [] }, years: {},
    ledger: [], loans: [], equity: { investors: 0, public: false, sharePrice: 0, shares: 1e8 },
    offices: {}, chainDeals: [], outputDeal: null, ips: {}, franchises: [], universes: [],
    tv: null, stream: null, paytv: [], label: null, publisher: null,
    author: null, heroes: null, pitches: [], buyersRel: {},
    awards: [], festivals: [], records: {}, flags: {},
    settings: { theme: o.theme || 'futuro', reduceMotion: false, autosave: true, sound: false },
    stats: { films: 0, hits: 0, flops: 0, oscars: 0, totalGross: 0 },
    slot: null, lastSave: 0, weeklyMarket: {}, rivalsBO: []
  };
  // capital inicial em dólares de 2025 por modo
  const startCap = { studio: 25e6, producer: 6e6, streaming: 150e6, tv: 60e6, author: .05e6, heroes: 120e6 }[o.mode] || 20e6;
  G.cash = E.real(startCap * (C.cur === 'USD' ? 1 : .8), o.year);
  if (o.mode === 'streaming') E.launchStreaming(o.streamName || (G.company.name + '+'), true);
  if (o.mode === 'tv') E.launchTV(o.channelName || ('Rede ' + G.company.name), true);
  if (o.mode === 'author') E.initAuthor(o);
  if (o.mode === 'heroes') E.initHeroes(o);
  if (o.mode === 'studio' && o.year >= 2000) G.cash *= 1.2;
  E.addNews(`${G.company.name} é fundada em ${C.capital}.`, 'company', { outlet: U.pick(D.OUTLETS[o.country] || D.OUTLETS.trade) });
  E.weeklyMarketRefresh();
  E.addNews(`Bem-vindo a ${E.year()}. Use os botões de tempo para avançar. Comece criando sua primeira produção.`, 'tip');
  return G;
};

// ---------- notícias e caixa de decisões ----------
E.addNews = (text, kind = 'world', o = {}) => {
  G.news.unshift({ t: G.t, text, kind, outlet: o.outlet || '', pid: o.pid || null, id: U.uid('n') });
  if (G.news.length > 260) G.news.length = 260;
  if (o.toast !== false && kind !== 'world' && window.UI && UI.toast) UI.toast(text, o.tone || kind);
};
// decisão não bloqueante: {title, text, options:[{label, fx:'actionId', args, tone}], expires, def}
E.addDecision = (d) => {
  d.id = d.id || U.uid('d'); d.t = G.t; d.expires = d.expires ?? (G.t + 4);
  if (d.key && G.inbox.some(x => x.key === d.key)) return;
  G.inbox.unshift(d);
  if (G.inbox.length > 40) G.inbox.length = 40;
  if (window.UI && UI.toast) UI.toast('Nova decisão: ' + d.title, 'decision');
};
E.resolveDecision = (id, optIdx) => {
  const i = G.inbox.findIndex(d => d.id === id); if (i < 0) return;
  const d = G.inbox[i]; G.inbox.splice(i, 1);
  const opt = d.options[optIdx] || d.options[d.def || 0];
  if (opt && opt.fx && E.FX[opt.fx]) E.FX[opt.fx](opt.args || {}, d);
};
E.FX = {}; // efeitos de decisões registrados pelos módulos

E.repAdd = d => { G.reputation = U.clamp(G.reputation + (d > 0 ? d * (1 - G.reputation / 112) : d), 0, 100); };
E.ledgerAdd = (amount, cat, desc, pid) => {
  G.cash += amount;
  const y = E.year();
  const Y = G.years[y] || (G.years[y] = { rev: 0, cost: 0, byCat: {}, tax: 0, profit: 0 });
  if (amount >= 0) Y.rev += amount; else Y.cost += -amount;
  Y.byCat[cat] = (Y.byCat[cat] || 0) + amount;
  if (pid) { const p = G.projects.find(x => x.id === pid); if (p) { p.money = p.money || { rev: 0, cost: 0, by: {} }; if (amount >= 0) p.money.rev += amount; else p.money.cost += -amount; p.money.by[cat] = (p.money.by[cat] || 0) + amount; } }
  if (Math.abs(amount) > 0 && desc) { G.ledger.unshift({ t: G.t, amount, cat, desc }); if (G.ledger.length > 300) G.ledger.length = 300; }
};

// ---------- salvar / carregar ----------
const STORE = {
  async save(name, data) { if (window.magnataFS) return window.magnataFS.save(name, data); localStorage.setItem('magnata:' + name, data); return true; },
  async load(name) { if (window.magnataFS) return window.magnataFS.load(name); return localStorage.getItem('magnata:' + name); },
  async del(name) { if (window.magnataFS) return window.magnataFS.del(name); localStorage.removeItem('magnata:' + name); return true; },
  async list() {
    if (window.magnataFS) return window.magnataFS.list();
    return Object.keys(localStorage).filter(k => k.startsWith('magnata:')).map(k => k.slice(8));
  }
};
E.STORE = STORE;
E.snapshot = () => { G.rs = U.rngState(); return JSON.stringify(G); };
E.saveGame = async (slot) => {
  slot = slot || G.slot || 'slot1'; G.slot = G.slot || slot; G.lastSave = Date.now();
  const data = E.snapshot();
  const meta = { name: G.company.name, mode: G.mode, country: G.country, date: E.fmtDate(G.t), cash: G.cash, rep: G.reputation, savedAt: Date.now(), color: G.company.color, emblem: G.company.emblem };
  try {
    await STORE.save(slot, data);
    await STORE.save(slot + '.meta', JSON.stringify(meta));
    return true;
  } catch (e) { console.error(e); return false; }
};
E.autosave = async () => {
  if (!G || !G.settings.autosave) return;
  // autosave rotativo (3 espaços)
  G.autoIdx = ((G.autoIdx || 0) % 3) + 1;
  const keepSlot = G.slot;
  await E.saveGame('auto' + G.autoIdx);
  G.slot = keepSlot;
  if (keepSlot) await E.saveGame(keepSlot);
};
E.listSaves = async () => {
  const keys = await STORE.list(); const out = [];
  for (const k of keys) if (k.endsWith('.meta')) {
    try { const m = JSON.parse(await STORE.load(k)); m.slot = k.slice(0, -5); out.push(m); } catch (e) { /* ignora */ }
  }
  return out.sort((a, b) => b.savedAt - a.savedAt);
};
E.loadGame = async (slot) => {
  E.initPeople();
  const raw = await STORE.load(slot); if (!raw) throw new Error('Jogo salvo não encontrado');
  E.loadFromString(raw); G.slot = slot.startsWith('auto') ? null : slot;
  return G;
};
E.loadFromString = (raw) => {
  const g = JSON.parse(raw);
  if (!g || !g.company || typeof g.t !== 'number') throw new Error('Arquivo inválido');
  G = window.G = E.migrate(g);
  U.seed(G.rs || G.seed || 1);
  E.weeklyMarketRefresh();
};
E.migrate = g => {
  g.v = g.v || 1;
  g.custom = g.custom || {}; g.flags = g.flags || {}; g.records = g.records || {}; g.years = g.years || {};
  g.settings = Object.assign({ theme: 'futuro', reduceMotion: false, autosave: true }, g.settings || {});
  g.v = E.SAVE_VERSION; return g;
};
E.deleteSave = async slot => { await STORE.del(slot); await STORE.del(slot + '.meta'); };
