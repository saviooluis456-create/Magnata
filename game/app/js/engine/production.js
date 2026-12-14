/* Magnata — produção: rascunho do assistente, custos, prazos, qualidade, eventos de set, leitura de texto (IA criativa offline) */
'use strict';

E.LEVELS = { protagonista: { name: 'Protagonista', w: 3, feeMul: 1, busy: 1 }, coadjuvante: { name: 'Coadjuvante', w: 1.4, feeMul: .35, busy: .7 }, participacao: { name: 'Participação', w: .4, feeMul: .1, busy: .2 } };
E.ORIGINS = [
  { id: 'original', name: 'Original', desc: 'Ideia nova da casa.' },
  { id: 'book', name: 'Obra comprada com direitos', desc: 'Livro, peça, HQ ou mangá: público já conhece.' },
  { id: 'script', name: 'Roteiro comprado', desc: 'Roteiro pronto do mercado (Black List).' },
  { id: 'true', name: 'Fatos reais', desc: 'Baseado em história verídica.' },
  { id: 'sequel', name: 'Continuação', desc: 'Sequência de uma obra sua.' },
  { id: 'spinoff', name: 'Spin-off / prequel', desc: 'Derivado de um universo seu.' },
  { id: 'revival', name: 'Revival / remake', desc: 'Retorno de uma obra antiga sua.' }
];
E.FX_MODES = [
  { id: 'pratico', name: 'Efeitos práticos', desc: 'Maquetes, maquiagem e explosões reais.' },
  { id: 'misto', name: 'Misto', desc: 'Prático no set, CGI na pós.' },
  { id: 'cgi', name: 'CGI', desc: 'Computação gráfica pesada.' }
];
E.MUSIC = [
  { id: 'original', name: 'Trilha original', q: 1.06, cost: 1 },
  { id: 'licenciada', name: 'Canções licenciadas + trilha', q: 1.04, cost: 1.6, aud: 3 },
  { id: 'biblioteca', name: 'Música de biblioteca', q: .92, cost: .25 }
];
E.RELEASE_STYLES = [
  { id: 'binge', name: 'Maratona (todos os episódios)' },
  { id: 'weekly', name: 'Semanal' },
  { id: 'two', name: 'Duas partes' }
];

E.budgetCol = f => D.F[f].budgetCol;
E.tierRange = (tierId, format, y = E.year()) => {
  const T = D.TIERS.find(t => t.id === tierId) || D.TIERS[2];
  const F = D.F[format]; const r = T[F.budgetCol] || T.film; const mul = F.budgetMul || 1;
  return [E.real(r[0] * 1e6 * mul, y), E.real(r[1] * 1e6 * mul, y)];
};
E.newDraft = (format = 'filme') => {
  const F = D.F[format];
  const d = {
    id: U.uid('p'), format, genre: format === 'novela' ? 'drama' : format === 'infantil' ? 'familia' : format === 'humor' ? 'comedia' : 'drama',
    origin: { type: 'original', ipId: null, parentId: null }, title: '', logline: '', synopsis: '', script: '', episodesText: [],
    chars: [], director: null, writer: null, producer: null, composer: null, host: null,
    crew: { F: null, E: null, R: null, O: null, V: null },
    tech: null, location: null, location2: null, fx: 'misto', sets: [], music: 'original', extras: 200, runtime: F.runtime, eps: F.eps,
    postCredits: false, tier: 'medio', budget: 0, dept: { art: 1, costume: 1, camera: 1, vfx: 1 },
    outlet: null, releaseStyle: 'binge', heroes: [], universe: null, novela: { cores: 4, slot: 21 }, showFormat: null
  };
  const [lo, hi] = E.tierRange('medio', format); d.budget = Math.round((lo + hi) / 2);
  if (['filme', 'serie', 'minisserie', 'animada', 'docserie'].includes(format) && G.country !== 'US') { const [l2, h2] = E.tierRange('baixo', format); d.tier = 'baixo'; d.budget = Math.round((l2 + h2) / 2.5); }
  const techs = E.techAvailable(); d.tech = (techs.find(t => !t.tv) || techs[0]).id;
  const locs = E.locationsAvailable(); d.location = (locs.find(l => l.country === G.country && l.type === 'estudio') || locs.find(l => l.country === G.country) || locs[0]).id;
  return d;
};
E.techAvailable = (y = E.year()) => D.TECH.filter(t => y >= t.from && y <= t.to);
E.locationsAvailable = (y = E.year()) => D.LOCATIONS.filter(l => y >= l.from && !(l.type === 'neve' && l.country === 'AQ' && y < 1990));
E.isEpisodic = f => D.F[f].perEp;
E.kind = f => D.F[f].kind;

// número de "unidades" pagas (episódios/capítulos)
E.units = d => D.F[d.format].perEp ? Math.max(1, d.eps) : 1;
// cachês somados (US$ nominal)
E.draftFees = (d, y = E.year()) => {
  const F = D.F[d.format]; const kind = F.kind === 'film' ? 'film' : (F.kind === 'series' ? 'ep' : 'chapter');
  const units = E.units(d); const lines = [];
  const add = (id, role, mul, label) => {
    if (!id) return; const p = E.person(id); if (!p) return;
    const neg = d.negotiated && d.negotiated[id + role];
    const each = neg != null ? neg : E.fee(p, kind, role, y) * mul;
    const total = kind === 'film' ? each : each * units;
    lines.push({ id, role, label, name: p.name, each, total });
  };
  d.chars.forEach(c => { if (c.actor) add(c.actor, 'A', E.LEVELS[c.level || 'coadjuvante'].feeMul, c.name || 'Elenco'); });
  add(d.director, 'D', kind === 'film' ? 1 : .6, 'Direção');
  add(d.writer, F.kind === 'novela' ? 'N' : 'W', 1, F.kind === 'novela' ? 'Autoria' : 'Roteiro');
  add(d.producer, 'P', kind === 'film' ? 1 : .5, 'Produção');
  add(d.composer, 'C', kind === 'film' ? 1 : .3, 'Música');
  add(d.host, 'H', 1, 'Apresentação');
  Object.entries(d.crew).forEach(([r, id]) => add(id, r, kind === 'film' ? 1 : .5, E.ROLE_NAMES[r]));
  return { lines, total: U.sum(lines, l => l.total) };
};
E.draftCost = (d, y = E.year()) => {
  const F = D.F[d.format]; const units = E.units(d);
  const loc = D.LOCATIONS.find(l => l.id === d.location) || D.LOCATIONS[0];
  const tech = D.TECH.find(t => t.id === d.tech) || D.TECH[0];
  const G2 = D.G[d.genre];
  const perUnit = d.budget; // abaixo da linha por unidade (filme: total)
  let btl = perUnit * units;
  // modificadores
  const fxMul = d.fx === 'cgi' ? 1.12 : d.fx === 'pratico' ? 1.02 : 1.06;
  const musicMul = (E.MUSIC.find(m => m.id === d.music) || E.MUSIC[0]).cost;
  btl *= (0.72 + .28 * loc.cost) * (0.85 + .15 * tech.cost) * fxMul;
  const setsCost = d.sets.length * E.real(F.kind === 'film' ? 350000 : 120000, y) * (d.sets.length > 6 ? 1.2 : 1);
  const extrasCost = (d.extras || 0) * E.real(F.kind === 'film' ? 220 : 60, y) * (F.kind === 'film' ? 25 : Math.min(units, 60) * 2);
  const musicCost = btl * .02 * (musicMul - 1);
  const fees = E.draftFees(d, y);
  const total = btl + setsCost + extrasCost + musicCost + fees.total;
  const qualified = (btl + setsCost) * .6;
  const rebate = loc.inc * qualified * (loc.country === 'UK' && y >= 2024 ? .75 : 1);
  const dept = D.DEPTS.map(x => {
    let share = x.base;
    if (x.id === 'vfx') share *= (d.fx === 'cgi' ? 3 : d.fx === 'pratico' ? .5 : 1.4) * (G2.cost > 1.3 ? 1.6 : 1) * d.dept.vfx;
    if (x.id === 'art') share *= d.dept.art * (d.fx === 'pratico' ? 1.3 : 1);
    if (x.id === 'costume') share *= d.dept.costume;
    if (x.id === 'camera') share *= d.dept.camera;
    return { id: x.id, name: x.name, share };
  });
  const sh = U.sum(dept.filter(x => x.id !== 'atl'), x => x.share);
  dept.forEach(x => { x.value = x.id === 'atl' ? fees.total : (btl + setsCost + extrasCost + musicCost) * x.share / sh; });
  return { btl, setsCost, extrasCost, musicCost, fees, total, rebate, dept, perUnit: total / units };
};
E.phaseWeeks = d => {
  const F = D.F[d.format]; let [dev, pre, shoot, post] = F.weeks;
  const tierF = { micro: .6, baixo: .8, medio: 1, alto: 1.3, blockbuster: 1.7 }[d.tier] || 1;
  if (F.kind === 'film') {
    shoot = Math.round(shoot * tierF * (d.runtime / 115));
    post = Math.round(post * (d.fx === 'cgi' ? 1.35 : d.fx === 'misto' ? 1.15 : 1) * (D.G[d.genre].cost > 1.3 ? 1.2 : 1) * (d.format === 'filme' && d.genre === 'animacao' ? 2 : 1));
  } else if (F.kind === 'series') {
    shoot = Math.max(4, Math.round(d.eps * (d.runtime / 50) * 1.4 * Math.sqrt(tierF)));
    post = Math.round(6 + d.eps * .8 * (d.fx === 'cgi' ? 1.3 : 1));
    if (d.format === 'animada') { shoot = Math.round(d.eps * 2); post = 8; }
  }
  if (d.origin.type === 'book' || d.origin.type === 'script') dev = Math.round(dev * .6);
  if (d.tech === 'led') { shoot = Math.round(shoot * .85); }
  if (d.tech === 'avid') post = Math.round(post * .85);
  return { dev: Math.max(2, dev), pre: Math.max(2, pre), shoot: Math.max(0, shoot), post: Math.max(0, post) };
};

// ---------- leitura de texto ("IA criativa" offline) ----------
const STOP = new Set('A O As Os Um Uma Uns Umas E É De Do Da Dos Das Em No Na Nos Nas Por Para Com Sem Sob Sobre Entre Até Após Que Quando Onde Como Mas Porém Se Ele Ela Eles Elas Seu Sua Seus Suas Este Esta Isso Aquilo Ao À Às Aos Mais Menos Muito Pouco Já Ainda Nunca Sempre Também Depois Antes Então Logo Enquanto Porque Pois Assim Cada Todo Toda Todos Todas Nada Tudo Ninguém Alguém Brasil Rio Paulo São Janeiro Fevereiro Março Abril Maio Junho Julho Agosto Setembro Outubro Novembro Dezembro Deus Capítulo Episódio Temporada Parte Ato Cena The And Of In On At To Mr Mrs Dr Dona Seu Senhor Senhora Doutor Doutora Capitão Rei Rainha Príncipe Princesa Ano Anos Dia Noite Hoje Amanhã Ontem Cidade Estado Governo Polícia Exército Igreja Escola Hospital Universidade Empresa Família'.split(' '));
E.extractNames = (text) => {
  const counts = {}; const order = [];
  if (!text) return [];
  const re = /(^|[^A-Za-zÀ-ÿ])([A-ZÀ-Ý][a-zà-ÿ'’]{2,}(?:\s(?:de|da|do|dos|das)?\s?[A-ZÀ-Ý][a-zà-ÿ'’]{2,})?)/g;
  const sentences = text.split(/(?<=[.!?\n])\s*/);
  sentences.forEach(s => {
    let m; let first = true;
    const trimmed = s.trim();
    while ((m = re.exec(trimmed))) {
      let w = m[2].trim();
      const idx = m.index + m[1].length;
      if (idx === 0 && first) { first = false; if (STOP.has(w.split(' ')[0])) continue; }
      first = false;
      const head = w.split(' ')[0];
      if (STOP.has(head)) continue;
      if (/^(Era|Quando|Depois|Mas|Porém|Enquanto|Agora|Então|Nesta|Neste|Nessa|Nesse|Num|Numa|Após|Durante|Certo|Certa)$/.test(head)) continue;
      if (D.LOCATIONS.some(l => l.name.startsWith(w))) continue;
      w = w.replace(/\s(de|da|do|dos|das)$/, '');
      if (!counts[w]) { counts[w] = 0; order.push(w); }
      counts[w]++;
    }
  });
  // junta "Ana" e "Ana Lúcia" (personagens repetidos)
  const names = order.filter(n => !order.some(o => o !== n && o.startsWith(n + ' ') && counts[o] >= 1));
  return names.slice(0, 14).map(n => ({ name: n, mentions: counts[n] + order.filter(o => o.startsWith(n + ' ')).reduce((s, o) => s + counts[o], 0), g: /a$|e$|is$|ice$|ete$|ine$|ane$/i.test(n.split(' ')[0]) && !/(José|Jorge|Felipe|Henrique|Dante|Vicente|Duarte|Jaime|Wagner)$/.test(n.split(' ')[0]) ? 'f' : 'm' }));
};
const CONFLICT = ['segredo', 'vingança', 'traição', 'morte', 'amor', 'ódio', 'mentira', 'herança', 'crime', 'culpa', 'medo', 'ambição', 'poder', 'desejo', 'sonho', 'luta', 'fuga', 'perigo', 'escolha', 'sacrifício', 'reviravolta', 'descobre', 'esconde', 'revela', 'enfrenta', 'precisa', 'deve', 'tenta', 'perde', 'conquista'];
E.analyzeText = (text, genre, format) => {
  const t = (text || '').trim(); const words = t ? t.split(/\s+/).length : 0;
  const lower = U.slug(t);
  const G2 = D.G[genre] || D.GENRES[3];
  const kwHits = G2.kw.filter(k => lower.includes(U.slug(k))).length;
  const conflict = CONFLICT.filter(k => lower.includes(U.slug(k))).length;
  const names = E.extractNames(t);
  const uniq = new Set(lower.split(/[^a-z0-9]+/).filter(w => w.length > 3)).size;
  const variety = words ? uniq / words : 0;
  let score = 30;
  const notes = [];
  if (words === 0) { notes.push('Sem texto: a crítica avaliará só o roteirista e a direção.'); return { score: 45, words, names, notes, kwHits, conflict, bonus: 0 }; }
  score += Math.min(22, words / 12);
  if (words < 40) notes.push('Sinopse curta: desenvolva conflito, personagens e desfecho.');
  else if (words > 250) notes.push('Texto detalhado: a leitura do roteiro conta a favor.');
  score += Math.min(16, kwHits * 4);
  if (kwHits === 0) notes.push(`A história não parece ${G2.name.toLowerCase()}: o público pode estranhar o gênero.`);
  else notes.push(`Elementos de ${G2.name.toLowerCase()} reconhecidos (${kwHits}).`);
  score += Math.min(18, conflict * 3);
  if (conflict < 2) notes.push('Pouco conflito dramático explícito.');
  else notes.push('Conflito claro e motivações fortes.');
  score += Math.min(10, names.length * 2);
  if (names.length) notes.push(`Personagens identificados: ${names.slice(0, 6).map(n => n.name).join(', ')}.`);
  if (variety > .55) score += 6; else if (variety < .35 && words > 60) { score -= 6; notes.push('Texto repetitivo.'); }
  if (/\?|!/.test(t)) score += 2;
  if (format === 'novela' && /núcleo|nucleo|vil[ãa]o|mocinh/.test(lower)) { score += 6; notes.push('Estrutura de núcleos de novela.'); }
  score = U.clamp(Math.round(score), 10, 98);
  return { score, words, names, notes, kwHits, conflict, bonus: Math.round((score - 55) / 4) };
};

// sugestão "Combina mais"
E.suggest = (role, d, o = {}) => {
  const y = E.year(); const kind = D.F[d.format].kind === 'film' ? 'film' : D.F[d.format].kind === 'series' ? 'ep' : 'chapter';
  const budgetRef = d.budget * E.units(d);
  const cand = E.searchPeople({ role, country: o.country, gender: o.gender, limit: 400, fast: true, minFame: o.minFame || 0 });
  const used = new Set(E.draftPeople(d));
  const scored = cand.filter(p => !used.has(p.id)).map(p => {
    const fit = E.genreFit(p, d.format === 'novela' ? 'novela' : d.genre) * 30;
    const fee = E.fee(p, kind, role, y) * (kind === 'film' ? 1 : E.units(d));
    const ratio = fee / Math.max(1, budgetRef);
    const sameCountry = p.c === G.country ? 8 : (p.c === 'US' || p.c === 'UK') ? 2 : -4;
    const s = E.talentSeen(p) * .55 + E.fameNow(p, y) * .35 + fit + sameCountry - Math.max(0, ratio - .15) * 120;
    return { p, s, fee };
  });
  scored.sort((a, b) => b.s - a.s);
  return scored.slice(0, o.limit || 12);
};
E.draftPeople = d => [...d.chars.map(c => c.actor), d.director, d.writer, d.producer, d.composer, d.host, ...Object.values(d.crew)].filter(Boolean);

// negociação de contrato: retorna {ok, counter, ask}
E.negotiate = (pid, role, offer, d) => {
  const p = E.person(pid); const y = E.year();
  const kind = D.F[d.format].kind === 'film' ? 'film' : D.F[d.format].kind === 'series' ? 'ep' : 'chapter';
  let ask = E.fee(p, kind, role, y);
  if (role === 'A') { const ch = d.chars.find(c => c.actor === pid); if (ch) ask *= E.LEVELS[ch.level || 'coadjuvante'].feeMul; }
  if (kind !== 'film' && role === 'D') ask *= .6;
  const o = E.poGet(pid);
  const interest = (d.scriptScore || 50) / 100;
  const dir = d.director ? E.fameNow(E.person(d.director), y) / 100 : 0;
  const rel = Math.min(.15, (o.worked || 0) * .05);
  const flex = .05 + .15 * interest + .08 * dir + rel + G.reputation / 1000;
  if (offer >= ask * (1 - flex)) return { ok: true, ask };
  if (offer >= ask * .55) return { ok: false, counter: ask * (1 - flex / 2), ask };
  return { ok: false, refused: true, ask };
};

// probabilidade de um talento aceitar o projeto (fama x reputação)
E.willJoin = (p, d) => {
  const fame = E.fameNow(p); const gap = fame - (G.reputation + 25);
  if (gap <= 0) return 1;
  const interest = (d.scriptScore || 50) / 100;
  return U.clamp(1 - gap / 60 + interest * .35, .08, 1);
};

// ---------- qualidade ----------
E.computeQuality = (p) => {
  const y = E.year(); const F = D.F[p.format]; const G2 = D.G[p.genre];
  const tag = p.format === 'novela' ? 'novela' : ['auditorio', 'talk', 'telejornal', 'reality', 'infantil', 'humor'].includes(p.format) ? ({ auditorio: 'auditorio', talk: 'talk', telejornal: 'jornal', reality: 'reality', infantil: 'infantil', humor: 'humor' }[p.format]) : p.genre;
  const pv = id => { const x = E.person(id); return x ? { t: E.talentNow(x, y), fit: E.genreFit(x, tag), fame: E.fameNow(x, y), spark: x.spark } : null; };
  const writer = pv(p.writer), director = pv(p.director), producer = pv(p.producer), composer = pv(p.composer), host = pv(p.host);
  const text = p.text || { score: 45 };
  let script = writer ? writer.t * .55 + writer.fit * 18 : 30;
  script += text.score * .3;
  if (p.origin.type === 'book') script += 4; if (p.origin.type === 'true') script += 2; if (p.origin.type === 'sequel') script -= 3;
  let direction = director ? director.t * .78 + director.fit * 20 : 30;
  if (p.director && p.director === p.writer) direction += 3;
  let acting = 35, starPower = 0, wsum = 0;
  if (p.chars.length) {
    let s = 0;
    p.chars.forEach(c => {
      if (!c.actor) return; const a = pv(c.actor); if (!a) return;
      const w = E.LEVELS[c.level || 'coadjuvante'].w;
      s += (a.t * .8 + a.fit * 20) * w; wsum += w;
      starPower += a.fame * w;
    });
    if (wsum) { acting = s / wsum; starPower /= wsum; }
  }
  if (host) { acting = Math.max(acting, host.t * .8 + host.fit * 20); starPower = Math.max(starPower, host.fame); }
  const chemistry = U.normal(0, 4);
  acting += chemistry;
  const crewIds = Object.values(p.crew).filter(Boolean);
  const crewT = crewIds.length ? U.avg(crewIds, id => E.talentNow(E.person(id), y)) : 40;
  const tech = D.TECH.find(t => t.id === p.tech) || D.TECH[0];
  const loc = D.LOCATIONS.find(l => l.id === p.location) || D.LOCATIONS[0];
  // adequação do orçamento ao gênero (dinheiro ajuda execução, mas não compra nota)
  const typical = E.real((F.kind === 'film' ? 40e6 : F.kind === 'series' ? 3e6 : F.kind === 'novela' ? .08e6 : .15e6) * G2.cost, y) * (D.COUNTRIES[G.country].cur === 'USD' ? 1 : .45);
  const adequacy = U.clamp(Math.pow(p.budget / typical, .22), .55, 1.25);
  let cgiQ = 1;
  if (p.fx === 'cgi') cgiQ = y < 1985 ? .75 : y < 1993 ? .88 : y < 2005 ? .98 : 1.05;
  if (p.fx === 'pratico') cgiQ = G2.cost > 1.3 && y > 2000 ? .96 : 1.04;
  let techQ = (crewT * .6 + 35) * tech.q * adequacy * cgiQ;
  techQ += (loc.value - 75) * .2 + Math.min(8, p.sets.length * 1.2);
  const music = composer ? composer.t * .9 + 8 : (p.music === 'biblioteca' ? 40 : 52);
  const prodBonus = producer ? (producer.t - 50) * .08 : -2;
  let artistic = script * .32 + direction * .28 + acting * .22 + techQ * .12 + music * .06 + prodBonus;
  // eventos de set acumulados
  artistic += p.qMod || 0;
  // faísca: novatos com potencial
  let sparkBoost = 0;
  p.chars.forEach(c => { if (!c.actor) return; const a = E.person(c.actor); if (a && E.fameNow(a, y) < 35 && a.spark > 85 && c.level !== 'participacao') sparkBoost += 3; });
  artistic += sparkBoost;
  const ent = script * .25 + direction * .15 + acting * .22 + techQ * .2 * (G2.cost > 1.2 ? 1.2 : 1) + starPower * .12 + music * .06;
  const soft = x => x > 68 ? 68 + (x - 68) * .62 : x;
  artistic = soft(artistic);
  p.q = {
    script: Math.round(script), direction: Math.round(direction), acting: Math.round(acting), tech: Math.round(techQ), music: Math.round(music),
    artistic: U.clamp(Math.round(artistic), 5, 99), entertainment: U.clamp(Math.round(soft(ent)), 5, 99), starPower: Math.round(starPower), adequacy, chemistry: Math.round(chemistry), sparkBoost
  };
  return p.q;
};
// estimativa (sem ruído) mostrada ao jogador antes de produzir
E.previewQuality = d => {
  const save = U.rngState(); const tmp = JSON.parse(JSON.stringify(d)); tmp.text = E.analyzeText([d.synopsis, d.script, (d.episodesText || []).join(' ')].join('\n'), d.genre, d.format);
  const q = E.computeQuality(tmp); U.seed(save); return q;
};

// ---------- iniciar produção ----------
E.startProduction = (d) => {
  const cost = E.draftCost(d); const ph = E.phaseWeeks(d);
  const p = JSON.parse(JSON.stringify(d));
  p.text = E.analyzeText([d.synopsis, d.script, (d.episodesText || []).join(' ')].join('\n'), d.genre, d.format);
  p.cost = cost.total; p.rebate = cost.rebate; p.feeLines = cost.fees.lines;
  p.created = G.t; p.phase = 'dev'; p.weeksLeft = ph.dev; p.phases = ph; p.spent = 0; p.qMod = 0;
  p.log = [{ t: G.t, text: 'Projeto aprovado e em desenvolvimento.' }];
  p.money = { rev: 0, cost: 0, by: {} };
  p.awards = []; p.noms = []; p.season = p.season || 1;
  p.owner = G.mode === 'producer' ? 'buyer' : 'own';
  if (!p.title) p.title = E.autoTitle(p);
  // agenda: ocupa talentos até o fim previsto
  const endT = G.t + ph.dev + ph.pre + ph.shoot + Math.round(ph.post * .3) + (D.F[p.format].kind === 'novela' || D.F[p.format].kind === 'show' ? Math.ceil(p.eps / 6) : 0);
  E.draftPeople(p).forEach(id => {
    const o = E.po(id); const lvl = p.chars.find(c => c.actor === id);
    const busyFrac = lvl ? E.LEVELS[lvl.level || 'coadjuvante'].busy : 1;
    o.busyUntil = Math.max(o.busyUntil || 0, G.t + ph.dev + Math.round((ph.pre + ph.shoot) * busyFrac) + (D.F[p.format].kind === 'novela' ? Math.ceil(p.eps / 6) : 0));
    o.projects = (o.projects || []); o.projects.push(p.id);
  });
  p.endEstimate = endT;
  G.projects.unshift(p);
  E.addNews(`${G.company.name} anuncia ${D.F[p.format].name.toLowerCase()} "${p.title}".`, 'project', { pid: p.id, outlet: U.pick(D.OUTLETS.trade) });
  return p;
};
E.autoTitle = p => {
  const names = (p.text && p.text.names) || [];
  const G2 = D.G[p.genre];
  const pools = {
    acao: ['Ponto de Ruptura', 'Fogo Cruzado', 'Operação Sombra', 'Contagem Regressiva', 'Linha de Fogo'], aventura: ['O Mapa Perdido', 'Além do Horizonte', 'A Ilha Esquecida'], comedia: ['Que Família é Essa?', 'Tudo por um Casamento', 'Férias Trocadas', 'Socorro, Minha Sogra!'],
    drama: ['O Peso do Silêncio', 'Tudo que Ficou', 'Raízes', 'A Última Carta'], terror: ['A Casa do Fim da Rua', 'Não Olhe para Trás', 'O Chamado da Noite'], suspense: ['A Testemunha', 'Sem Rastros', 'O Quarto Fechado'],
    scifi: ['Órbita', 'Horizonte de Eventos', 'Projeto Aurora'], fantasia: ['O Reino de Cristal', 'A Profecia', 'Coração de Dragão'], romance: ['Para Sempre Agora', 'Cartas ao Mar', 'Antes do Fim'], romcom: ['Amor em Pauta', 'Plano B', 'Casamento por Acaso'],
    animacao: ['A Grande Jornada de Bento', 'Pipoca e Trovão', 'O Pequeno Navegador'], musical: ['Ritmo da Cidade', 'Último Ato', 'Samba de Uma Nota Só'], policial: ['Território Inimigo', 'Distrito Zero', 'Código de Honra'], biografia: ['A Voz', 'Uma Vida Inteira', 'O Lendário'],
    guerra: ['Trincheiras', 'Batalhão 17', 'Última Ofensiva'], faroeste: ['Sol de Sangue', 'O Cangaceiro Errante', 'Poeira e Pólvora'], heroi: ['Guardião', 'Força Rubra', 'O Vigilante'], documentario: ['Por Trás da Cortina', 'Arquivo Vivo', 'Retrato'],
    historico: ['O Império', 'A Coroa e a Espada', 'Independência'], familia: ['Meu Amigo Gigante', 'O Natal de Lia', 'A Turma da Rua Azul']
  };
  if (p.format === 'novela') return U.pick(['Paixão Proibida', 'Terra Bendita', 'Laços de Sangue', 'Mar Revolto', 'Doce Veneno', 'A Herdeira', 'Coração Selvagem', 'Vida Nova']);
  if (['reality', 'auditorio', 'talk', 'humor', 'telejornal', 'infantil'].includes(p.format)) return ({ reality: 'Casa dos Desafios', auditorio: 'Domingo Show', talk: 'Noite Adentro', humor: 'Riso Solto', telejornal: 'Jornal ' + G.company.name.split(' ')[0], infantil: 'Turma da Manhã' })[p.format];
  if (names.length && U.chance(.4)) return names[0].name + (U.chance(.5) ? '' : ': ' + U.pick(pools[p.genre] || pools.drama));
  return U.pick(pools[p.genre] || pools.drama);
};

// ---------- avanço semanal da produção ----------
const PHASES = ['dev', 'pre', 'shoot', 'post', 'ready'];
E.PHASE_NAMES = { dev: 'Desenvolvimento', pre: 'Pré-produção', shoot: 'Filmagem', post: 'Pós-produção', ready: 'Pronto para lançar', release: 'Em lançamento', running: 'Em cartaz / no ar', done: 'Concluído', cancelled: 'Cancelado', paused: 'Pausado' };
const SPEND = { dev: .03, pre: .12, shoot: .55, post: .30 };
E.tickProduction = (p) => {
  if (!['dev', 'pre', 'shoot', 'post'].includes(p.phase)) return;
  if (G.flags.prodHalt && G.flags.prodHalt > G.t && p.phase === 'shoot') { if (E.week() % 4 === 0) p.log.push({ t: G.t, text: 'Filmagens paralisadas por fator externo.' }); return; }
  const F = D.F[p.format];
  const phaseTotal = p.phases[p.phase] || 1;
  // custo semanal (programas diários e novelas: só preparo antes de ir ao ar)
  let spendBase = p.cost;
  if (F.kind === 'novela' || F.kind === 'show') spendBase = p.cost * Math.min(1, 30 / Math.max(1, p.eps)) * .5;
  const fast = p.speed === 'fast' ? 1.6 : 1;
  const weekly = spendBase * SPEND[p.phase] / phaseTotal * (p.speed === 'fast' ? 1.25 : 1);
  if (p.owner === 'own') E.ledgerAdd(-weekly, 'produção', null, p.id);
  p.spent += weekly;
  p.weeksLeft -= fast;
  if (p.phase === 'shoot' || p.phase === 'pre') E.setEvents(p);
  if (p.weeksLeft <= 0) {
    const i = PHASES.indexOf(p.phase); p.phase = PHASES[i + 1];
    while (p.phase !== 'ready' && (p.phases[p.phase] || 0) <= 0) p.phase = PHASES[PHASES.indexOf(p.phase) + 1];
    p.weeksLeft = p.phases[p.phase] || 0;
    p.log.push({ t: G.t, text: 'Nova fase: ' + E.PHASE_NAMES[p.phase] + '.' });
    if (p.phase === 'shoot') E.addNews(`Começam as filmagens de "${p.title}".`, 'project', { pid: p.id, toast: false });
    if (p.phase === 'ready') E.finishProduction(p);
  }
};
E.finishProduction = p => {
  E.computeQuality(p);
  // incentivo fiscal entra 52 semanas depois da entrega
  if (p.rebate > 0 && p.owner === 'own') G.pendingRebates = (G.pendingRebates || []).concat([{ t: G.t + 52, amount: p.rebate, pid: p.id, title: p.title }]);
  E.draftPeople(p).forEach(id => { const o = E.po(id); o.worked = (o.worked || 0) + 1; });
  E.addNews(`"${p.title}" termina a produção e está pronto para lançamento.`, 'project', { pid: p.id, tone: 'good' });
  if (G.mode === 'producer' || p.owner === 'buyer') E.deliverToBuyer && E.deliverToBuyer(p);
  else if (p.autoOutlet) E.autoLaunch && E.autoLaunch(p);
};

// eventos de set
E.setEvents = (p) => {
  const base = p.phase === 'shoot' ? .035 : .012;
  if (!U.chance(base)) return;
  const evs = [
    () => { const w = U.ri(1, 2); p.weeksLeft += w; E.ledgerAdd(-p.cost * .015 * w, 'produção', `Atraso por chuva em "${p.title}"`, p.id); p.log.push({ t: G.t, text: `Chuvas atrasaram as filmagens em ${w} semana(s).` }); E.addNews(`Chuva atrasa filmagens de "${p.title}".`, 'project', { pid: p.id, tone: 'warn' }); },
    () => { const extra = p.cost * U.rr(.05, .15); E.addDecision({ title: `Estouro de orçamento em "${p.title}"`, text: `A produção pede ${E.money(extra)} a mais para manter o plano. Cortar cenas reduz a qualidade.`, options: [{ label: `Aprovar ${E.money(extra)}`, fx: 'overrun', args: { pid: p.id, extra, ok: true } }, { label: 'Cortar cenas', fx: 'overrun', args: { pid: p.id, extra, ok: false }, tone: 'warn' }], def: 1, pid: p.id }); },
    () => { const lead = p.chars.find(c => c.level === 'protagonista' && c.actor); if (!lead) return; const a = E.person(lead.actor); p.weeksLeft += 2; p.log.push({ t: G.t, text: `${a.name} se machucou numa cena de ação.` }); E.addNews(`${a.name} sofre acidente no set de "${p.title}"; filmagens param por 2 semanas.`, 'project', { pid: p.id, tone: 'warn' }); },
    () => { const extra = p.cost * .06; E.addDecision({ title: `Regravações em "${p.title}"`, text: 'O diretor quer regravar o terceiro ato. Custa mais, mas melhora o filme.', options: [{ label: `Regravar (${E.money(extra)})`, fx: 'reshoot', args: { pid: p.id, extra, ok: true } }, { label: 'Manter como está', fx: 'reshoot', args: { pid: p.id, ok: false } }], def: 1, pid: p.id }); },
    () => { p.qMod += 2; p.log.push({ t: G.t, text: 'A química do elenco impressiona a equipe.' }); E.addNews(`Bastidores: elenco de "${p.title}" vive clima de festa no set.`, 'project', { pid: p.id, toast: false }); },
    () => { p.hype = (p.hype || 0) + 6; p.qMod -= 1; E.addNews(`Fotos do set de "${p.title}" vazam e viralizam.`, 'project', { pid: p.id }); },
    () => { const lead = p.chars.find(c => c.actor && E.fameNow(E.person(c.actor)) > 70); if (!lead) return; const a = E.person(lead.actor); E.addDecision({ title: `Crise com ${a.name}`, text: `${a.name} exige mudanças no roteiro e mais tempo de tela.`, options: [{ label: 'Ceder', fx: 'diva', args: { pid: p.id, ok: true } }, { label: 'Bater o pé', fx: 'diva', args: { pid: p.id, ok: false }, tone: 'warn' }], def: 0, pid: p.id }); },
    () => { if (p.fx === 'pratico' || p.sets.length) { p.weeksLeft += 1; E.ledgerAdd(-p.cost * .02, 'produção', `Incêndio em cenário de "${p.title}"`, p.id); p.log.push({ t: G.t, text: 'Um cenário pegou fogo; ninguém se feriu.' }); E.addNews(`Incêndio atinge cenário de "${p.title}".`, 'project', { pid: p.id, tone: 'warn' }); } }
  ];
  U.pick(evs)();
};
E.FX.overrun = (a) => { const p = G.projects.find(x => x.id === a.pid); if (!p) return; if (a.ok) { E.ledgerAdd(-a.extra, 'produção', `Orçamento extra de "${p.title}"`, p.id); p.qMod += 1; p.cost += a.extra; } else { p.qMod -= 4; p.log.push({ t: G.t, text: 'Cenas cortadas para conter custos.' }); } };
E.FX.reshoot = (a) => { const p = G.projects.find(x => x.id === a.pid); if (!p) return; if (a.ok) { E.ledgerAdd(-a.extra, 'produção', `Regravações de "${p.title}"`, p.id); p.qMod += 4; p.cost += a.extra; if (['shoot', 'post'].includes(p.phase)) p.weeksLeft += 3; else if (p.q) p.q.artistic = Math.min(99, p.q.artistic + 3); } };
E.FX.diva = (a) => { const p = G.projects.find(x => x.id === a.pid); if (!p) return; if (a.ok) { p.qMod -= 1; p.cost *= 1.02; } else { p.qMod -= U.chance(.5) ? 3 : 0; p.log.push({ t: G.t, text: 'Clima tenso no set.' }); } };

// pausar / acelerar / cancelar
E.setSpeed = (pid, speed) => { const p = G.projects.find(x => x.id === pid); if (p) p.speed = speed; };
E.cancelProject = pid => {
  const p = G.projects.find(x => x.id === pid); if (!p) return;
  p.phase = 'cancelled';
  // contratos pay-or-play: paga 30% dos cachês restantes
  const owed = (p.feeLines || []).reduce((s, l) => s + l.total, 0) * .3 * (1 - p.spent / Math.max(1, p.cost));
  if (owed > 0 && p.owner === 'own') E.ledgerAdd(-owed, 'produção', `Multas de cancelamento de "${p.title}"`, p.id);
  E.draftPeople(p).forEach(id => { const o = E.po(id); o.busyUntil = G.t; });
  E.addNews(`${G.company.name} cancela "${p.title}".`, 'project', { pid: p.id, tone: 'bad' });
};
