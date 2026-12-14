/* Magnata — motor de bilheteria: lançamento, marketing, rastreamento, fins de semana, internacional, janelas, desfechos */
'use strict';

E.SIZES = [
  { id: 'limited', name: 'Limitado', frac: .1, f: .22, legs: 1.3 },
  { id: 'medium', name: 'Médio', frac: .45, f: .62, legs: 1.05 },
  { id: 'wide', name: 'Amplo', frac: .85, f: 1, legs: 1 },
  { id: 'saturation', name: 'Saturação', frac: 1, f: 1.06, legs: .9 }
];
E.GRADES = [['A+', 90, 4.8], ['A', 85, 3.6], ['A−', 80, 3.2], ['B+', 75, 2.95], ['B', 70, 2.75], ['B−', 64, 2.62], ['C+', 58, 2.55], ['C', 52, 2.5], ['C−', 46, 2.42], ['D', 40, 2.3], ['F', -1, 2.2]];
E.FATES = {
  normal: { name: 'Normal', desc: 'Recepção dentro do esperado.' },
  aclamada: { name: 'Aclamada', desc: 'A crítica se apaixonou.', c: 10, a: 4 },
  massacrada: { name: 'Massacrada', desc: 'A crítica destruiu.', c: -18, a: -6 },
  dividida: { name: 'Dividiu a crítica', desc: 'Ame ou odeie.', c: -4, spread: true },
  cult: { name: 'Virou cult', desc: 'Pequena na estreia, gigante com o tempo.', c: 3, legs: 1.1, cult: true },
  culposo: { name: 'Prazer culposo', desc: 'Crítica torce o nariz, público se diverte.', c: -14, a: 9 },
  incompreendida: { name: 'Incompreendida', desc: 'À frente do seu tempo.', c: -10, a: -8, cult: true },
  bocaaboca: { name: 'Cresceu no boca a boca', desc: 'Semana após semana, mais gente.', a: 4, legs: 1.45 },
  zeitgeist: { name: 'Pegou o espírito do momento', desc: 'Virou assunto em todo lugar.', a: 6, interest: 1.45 },
  tropeco: { name: 'Tropeçou', desc: 'Algo deu errado no caminho.', a: -6, interest: .72 }
};
E.critics = (y) => {
  const L = [['Roger Ebert', 'Chicago Sun-Times', 1967, 2013], ['Pauline Kael', 'The New Yorker', 1968, 1991], ['Bosley Crowther', 'The New York Times', 1950, 1967], ['Rubens Ewald Filho', 'Estadão', 1970, 2019], ['Isabela Boscov', 'Veja', 1990, 2026], ['Pablo Villaça', 'Cinema em Cena', 1997, 2026], ['Inácio Araújo', 'Folha de S.Paulo', 1980, 2026], ['Mark Kermode', 'BBC', 1990, 2026], ['Peter Bradshaw', 'The Guardian', 1999, 2026], ['A. O. Scott', 'The New York Times', 2000, 2023], ['Manohla Dargis', 'The New York Times', 2004, 2026], ['Justin Chang', 'The New Yorker', 2010, 2026], ['David Ehrlich', 'IndieWire', 2014, 2026], ['Peter Debruge', 'Variety', 2010, 2026], ['Owen Gleiberman', 'Variety', 1990, 2026], ['David Rooney', 'The Hollywood Reporter', 2005, 2026], ['Jean-Michel Frodon', 'Le Monde', 1990, 2010], ['Paulo Portugal', 'Expresso', 2000, 2026], ['Andrew Sarris', 'The Village Voice', 1960, 1989], ['Vincent Canby', 'The New York Times', 1969, 1993], ['Kim Young-jin', 'Cine21', 2000, 2026], ['Paulo Emílio Sales Gomes', 'O Estado de S. Paulo', 1950, 1977]];
  return L.filter(c => y >= c[2] && y <= Math.max(c[3], 2026 + (y > 2026 ? 99 : 0)));
};
E.gradeOf = (aud, hype) => {
  const s = aud - Math.max(0, ((hype || 0) - 60) * .2);
  return E.GRADES.find(g => s >= g[1]) || E.GRADES[E.GRADES.length - 1];
};
E.genrePop = (genre, y) => { const pop = D.G[genre].pop; const i = U.clamp((y - 1950) / 10, 0, 7.99); const a = Math.floor(i), b = Math.min(7, a + 1); return U.lerp(pop[a], pop[b], i - a); };
E.split = (k, indie) => indie ? [.5, .48, .45, .42, .40, .35][Math.min(k, 5)] : [.6, .55, .5, .45, .4, .35][Math.min(k, 5)];
E.mktRef = (c = G.country, y = E.year()) => Math.max(E.real(.4e6, y), E.boxMarket(c, y) * .0105);
E.mktCost = (p, actionId) => {
  const A = D.MARKETING.find(m => m.id === actionId); const size = E.SIZES.find(s => s.id === (p.release && p.release.size)) || E.SIZES[2];
  const sizeK = { limited: .25, medium: .55, wide: 1, saturation: 1.2 }[size.id];
  return A.cost * E.mktRef() * sizeK;
};
E.mktAvailable = (y = E.year()) => D.MARKETING.filter(m => y >= m.from && !(m.id === 'tvads' && !E.hasTV(G.country, y)));
E.maxScreens = () => {
  const mw = E.maxWide(G.country, E.year());
  const access = U.clamp(.3 + G.reputation / 100 * .85 + (G.chainDeals || []).length * .12, .3, 1);
  return Math.round(mw * access);
};
E.awarenessBase = p => {
  let a = .04 + (p.q ? p.q.starPower : 30) / 100 * .22 + (p.hype || 0) / 250;
  if (p.origin.type === 'book' && p.origin.ipId) { const ip = E.ipById(p.origin.ipId); if (ip) a += ip.fame / 100 * .28; }
  if (p.origin.parentId) { const par = G.projects.find(x => x.id === p.origin.parentId); if (par && par.bo) a += U.clamp(par.bo.dom / Math.max(1, E.boxMarket(G.country, E.year()) * .03), 0, .35); else a += .1; }
  if (p.heroes && p.heroes.length) a += U.clamp(U.avg(p.heroes.map(h => E.heroByName(h)).filter(Boolean), h => h.fame) / 100 * .3, 0, .3);
  return U.clamp(a, .02, .7);
};
E.awareness = p => {
  const mk = (p.release && p.release.mkt) || {};
  const sumAw = U.sum(Object.keys(mk).filter(k => mk[k]), k => (D.MARKETING.find(m => m.id === k) || {}).aw || 0);
  const base = E.awarenessBase(p);
  return U.clamp(1 - (1 - base) * Math.exp(-2.2 * sumAw), .02, .985);
};
E.interest = (p, noFate) => {
  const y = E.year(p.release ? p.release.t : G.t);
  const ent = p.q ? p.q.entertainment : 55;
  let i = E.genrePop(p.genre, y) * (.3 + ent / 100) * (.85 + (p.q ? p.q.starPower : 30) / 250);
  const C = D.COUNTRIES[G.country];
  if (G.country !== 'US') i *= .74 + C.nationalShare * .6;
  if (p.origin.type === 'book') i *= 1.08; if (p.origin.type === 'sequel') i *= 1.12;
  const tech = D.TECH.find(t => t.id === p.tech); if (tech && tech.hype) i *= 1 + tech.hype / 100;
  i *= 1 + Math.min(.25, (p.hype || 0) / 200);
  if (p.heroes && p.heroes.length && G.heroes) i *= (1 + G.heroes.momentum / 200) * (1 - Math.min(.4, G.heroes.fatigue / 150));
  if (!noFate && p.fate && E.FATES[p.fate].interest) i *= E.FATES[p.fate].interest;
  return i;
};
// projeção (sem ruído): total doméstico e abertura
E.project = (p, tRel) => {
  const y = E.year(tRel || G.t);
  const market = E.boxMarket(G.country, y);
  const aw = E.awareness(p), it = E.interest(p, true);
  const raw = .07 * Math.pow(aw, 1.5) * Math.pow(it, 3);
  let share = .09 * (1 - Math.exp(-raw / .09));
  const size = E.SIZES.find(s => s.id === (p.release && p.release.size)) || E.SIZES[2];
  const screensWanted = Math.round(E.maxWide(G.country, y) * size.frac);
  const screens = Math.min(screensWanted, E.maxScreens());
  const scrF = size.f * Math.pow(screens / Math.max(1, screensWanted), .6);
  share *= scrF * E.seasonality(E.week(tRel || G.t));
  const total = market * share;
  const legs = 2.9 * D.G[p.genre].legs * size.legs;
  return { total, opening: total / legs, aw, it, screens, legs };
};
E.trackingFor = p => {
  const pr = E.project(p, p.release.t);
  const aw = E.awareness(p);
  const def = U.clamp(aw * .45 * Math.min(1.5, E.interest(p, true)), .01, .9);
  const first = U.clamp(def * .35 * (pr.total / Math.max(1, E.boxMarket(G.country, E.year()) * .02)), .005, .6);
  return { aw, def, first, lo: pr.opening * .78, hi: pr.opening * 1.22, screens: pr.screens };
};

// carga de concorrência real por semana (doméstico)
E.realFilms = (() => {
  let cache = null;
  return () => {
    if (cache) return cache;
    cache = D.FILMS_RAW.trim().split('\n').map((l, i) => {
      const [title, year, month, studio, genre, budget, ww, dom, critic, country] = l.split('|');
      const f = { id: 'f' + i, title, year: +year, month: +month, studio, genre, budget: +budget * 1e6, ww: +ww * 1e6, dom: +dom * 1e6, critic: +critic, country };
      if (!f.ww) { const h = U.hashStr(f.title) % 1000 / 1000; f.sim = true; f.ww = f.budget * (1.6 + h * 3.2); f.dom = f.country === 'US' ? f.ww * .38 : 0; f.critic = 55 + Math.round(h * 40); }
      f.week = Math.min(51, Math.round((f.month - 1) * 4.33 + (U.hashStr(f.title) % 3)));
      return f;
    });
    return cache;
  };
})();
E.localGross = (f, c) => {
  const intl = Math.max(0, f.ww - f.dom);
  if (c === 'US') return f.dom || (f.country === 'US' ? f.ww * .4 : f.ww * .03);
  if (f.country === c && !f.dom) return f.ww * .92;
  if (f.country === c) return f.ww * .5;
  const T = D.TERRITORIES.find(t => t.id === c); return intl * (T ? T.share : .01) * (f.country === 'BR' && c === 'PT' ? 3 : 1);
};
E.weeklyMarketRefresh = () => {
  const y = E.year(); const c = G.country; const key = c + y;
  if (G.weeklyMarket && G.weeklyMarket.key === key) return;
  const loads = new Array(60).fill(0); const runs = [];
  E.realFilms().filter(f => f.year === y || f.year === y - 1).forEach(f => {
    const g = E.localGross(f, c); if (g < 1) return;
    const legs = 3 * D.G[f.genre].legs; const w1 = g / legs * 1.55; const r = U.clamp(1 - 1.55 / legs, .2, .8);
    const startW = f.year === y ? f.week : f.week - 52;
    const weeks = [];
    for (let k = 0; k < 20; k++) { const w = startW + k; const v = w1 * Math.pow(r, k); if (w >= 0 && w < 60) loads[w] += v; weeks.push(v); }
    runs.push({ id: f.id, title: f.title, studio: f.studio, startW, weeks, total: g, genre: f.genre, critic: f.critic, real: !f.sim });
  });
  G.weeklyMarket = { key, loads, runs };
};
E.compFactor = (t) => {
  E.weeklyMarketRefresh();
  const wm = E.boxMarket(G.country, E.year(t)) / 52;
  const load = (G.weeklyMarket.loads[E.week(t)] || 0) / Math.max(1, wm);
  return U.clamp(1.12 - .55 * load, .55, 1.12);
};

// ---------- lançamento ----------
E.planRelease = (p, o) => {
  p.release = Object.assign({ t: G.t + 8, size: 'wide', mkt: { trailer: true, posters: true }, festival: null, festivalT: null }, p.release || {}, o || {});
  return p.release;
};
E.confirmRelease = (p) => {
  // paga marketing
  let mktTotal = 0;
  Object.keys(p.release.mkt).forEach(k => { if (p.release.mkt[k]) mktTotal += E.mktCost(p, k); });
  p.release.mktSpent = mktTotal;
  if (mktTotal > 0) E.ledgerAdd(-mktTotal, 'marketing', `Campanha de "${p.title}"`, p.id);
  else if (mktTotal < 0) E.ledgerAdd(-mktTotal, 'parcerias', `Parcerias com marcas: "${p.title}"`, p.id);
  if (p.release.mkt.brands) { const brand = U.pick(Object.values(D.ADVERTISERS).flat()); p.release.brand = brand; E.addNews(`${brand} fecha parceria com "${p.title}".`, 'project', { pid: p.id, toast: false }); }
  p.phase = 'release'; p.outlet = 'cinema';
  p.hype = (p.hype || 0) + U.sum(Object.keys(p.release.mkt).filter(k => p.release.mkt[k]), k => (D.MARKETING.find(m => m.id === k) || {}).hype || 0);
  if (p.release.festival) E.submitFestival && E.submitFestival(p, p.release.festival);
  E.addNews(`"${p.title}" ganha data de estreia: ${E.fmtDate(p.release.t)}.`, 'project', { pid: p.id, toast: false });
  E.offerDistribution(p);
};
E.assignFate = p => {
  const q = p.q; let w = { normal: 50, aclamada: q.artistic > 75 ? 14 : 4, massacrada: q.artistic < 45 ? 14 : 3, dividida: 6, cult: q.artistic > 65 ? 5 : 2, culposo: q.entertainment > q.artistic + 5 ? 8 : 3, incompreendida: q.artistic > 70 ? 4 : 1, bocaaboca: q.entertainment > 68 ? 8 : 3, zeitgeist: 3 + (p.hype || 0) / 20, tropeco: 5 };
  const keys = Object.keys(w); return U.wpick(keys, k => w[k]);
};
E.reviewScores = p => {
  const F = E.FATES[p.fate] || {}; const G2 = D.G[p.genre];
  let critic = p.q.artistic + G2.critic + U.normal(0, 6) + (F.c || 0) + (p.festivalBoost || 0);
  let aud = p.q.entertainment + G2.aud + U.normal(0, 5) + (F.a || 0) + (p.release && p.release.mkt && p.release.mkt.licenciada ? 2 : 0);
  if (F.spread) critic += U.chance(.5) ? 10 : -14;
  p.critic = U.clamp(Math.round(critic), 3, 99); p.audience = U.clamp(Math.round(aud), 5, 99);
  const crs = U.shuffle(E.critics(E.year()).slice()).slice(0, 3);
  p.reviews = crs.map(([name, outlet]) => {
    const s = U.clamp(p.critic + U.normal(0, 9), 0, 100);
    const good = ['Uma obra de rara potência.', 'Direção segura e elenco em estado de graça.', 'Entretenimento de primeira, com alma.', 'Um dos melhores do ano.', 'Emociona sem pedir licença.'];
    const mid = ['Competente, mas esquecível.', 'Tem bons momentos, falta coragem.', 'Diverte, mas não surpreende.', 'O elenco segura um roteiro irregular.'];
    const bad = ['Um desperdício de talento.', 'Confuso e arrastado.', 'Nem o orçamento salva.', 'Difícil chegar ao fim.'];
    return { name, outlet, score: Math.round(s), text: U.pick(s >= 75 ? good : s >= 50 ? mid : bad) };
  });
};
E.startRun = p => {
  const y = E.year();
  p.fate = p.fate || E.assignFate(p);
  E.reviewScores(p);
  const proj = E.project(p, G.t);
  const grade = E.gradeOf(p.audience, p.hype);
  p.cinemaScore = grade[0];
  const F = E.FATES[p.fate] || {};
  const size = E.SIZES.find(s => s.id === p.release.size) || E.SIZES[2];
  let legs = grade[2] * D.G[p.genre].legs * size.legs * (F.legs || 1) * U.rr(.85, 1.15);
  legs = U.clamp(legs, 1.9, 9);
  const fx = E.interest(p) / Math.max(.01, E.interest(p, true));
  let total = proj.total * fx * U.lognormal(.28) * E.compFactor(G.t) * (G.flags.cinemaShock && G.flags.cinemaShock.until > G.t ? G.flags.cinemaShock.f : 1);
  // crítica e público influenciam (correlação moderada)
  total *= (.82 + (p.audience - 50) / 160) * (.94 + (p.critic - 50) / 500);
  const opening = total / legs;
  const r = U.clamp(1 - 1.55 / legs, .15, .86);
  p.bo = { size: size.id, screens: proj.screens, opening, legsPlanned: legs, r, total: 0, dom: 0, weeks: [], intl: {}, intlTotal: 0, days: [], rentals: 0, startT: G.t, w1: opening * 1.55 };
  // dias da estreia (quinta de pré-estreia, sexta, sábado, domingo)
  const thu = opening * U.rr(.06, .14);
  p.bo.days = [['Qui (pré)', thu], ['Sex', opening * .38 - thu], ['Sáb', opening * .36], ['Dom', opening * .26], ['Seg', opening * .09], ['Ter', opening * .11], ['Qua', opening * .08]].map(([d, v]) => ({ d, v: Math.max(0, v) }));
  p.phase = 'running'; p.outlet = 'cinema';
  const tk = E.ticketUSD(G.country, y);
  E.addNews(`"${p.title}" estreia com ${E.money(opening)} no fim de semana (${U.num(opening / tk)} ingressos) em ${U.num(proj.screens)} salas.`, 'boxoffice', { pid: p.id, outlet: U.pick(D.OUTLETS.trade), tone: opening > E.boxMarket(G.country, y) * .004 ? 'good' : 'info' });
  // recorde
  if (!G.records.opening || opening > G.records.opening.v) G.records.opening = { v: opening, title: p.title, t: G.t };
  E.startIntl(p);
};
E.tickBoxOffice = p => {
  if (p.phase !== 'running' || p.outlet !== 'cinema' || !p.bo) return;
  const k = G.t - p.bo.startT;
  const y = E.year();
  let gross = p.bo.w1 * Math.pow(p.bo.r, k) * U.rr(.93, 1.07);
  if (k > 0) gross *= E.compFactor(G.t) / 1.0 * (E.seasonality(E.week()) / Math.max(.6, E.seasonality(E.week(p.bo.startT))));
  if (G.flags.cinemaShock && G.flags.cinemaShock.until > G.t) gross *= G.flags.cinemaShock.f;
  if (p.awardBuzz && p.awardBuzz > G.t) gross *= 1.25;
  const screens = Math.max(10, Math.round(p.bo.screens * Math.max(.04, Math.pow(p.bo.r, k * .75))));
  const C = D.COUNTRIES[G.country];
  const rental = gross * (1 - C.tkTax) * E.split(k, G.reputation < 40);
  p.bo.weeks.push({ t: G.t, gross, screens, tickets: gross / E.ticketUSD(G.country, y), avg: gross / screens });
  p.bo.dom += gross; p.bo.rentals += rental;
  G.stats.totalGross += gross;
  E.ledgerAdd(rental, 'bilheteria', null, p.id);
  // internacional
  E.tickIntl(p, k);
  const done = (k >= 2 && gross < Math.max(p.bo.dom * .004, E.real(20000))) || k >= 30;
  if (done) E.endRun(p);
};
E.endRun = p => {
  p.phase = 'done';
  E.settleIntl(p);
  const y = E.year();
  const anc = E.ancillaryMult(y);
  const ancTotal = (p.bo.rentals + p.bo.intlRental) * anc;
  const merch = D.G[p.genre].merch * (p.bo.dom + p.bo.intlTotal) * .05 * (p.heroes && p.heroes.length ? 1.5 : 1) * (y >= 1977 ? 1 : .3);
  p.anc = { total: ancTotal + merch, weeks: 104, paid: 0, merch, label: E.ancLabel(y) };
  const cost = p.cost + (p.release.mktSpent || 0);
  const revEst = p.bo.rentals + p.bo.intlRental + ancTotal + merch;
  p.roi = revEst / Math.max(1, cost);
  p.result = E.classify(p);
  const tk = E.ticketUSD(G.country, y);
  p.bo.tickets = p.bo.dom / tk;
  G.stats.films++;
  if (p.roi >= 1.5) G.stats.hits++; if (p.roi < .7) G.stats.flops++;
  // reputação e fama
  const repDelta = U.clamp((p.critic - 60) / 8 + Math.log2(Math.max(.2, p.roi)) * 2.2, -8, 10);
  E.repAdd(repDelta);
  G.repAbroad = U.clamp(G.repAbroad + Math.max(0, p.bo.intlTotal / Math.max(1, p.bo.dom + 1)) * 2 + (p.critic > 80 ? 1.5 : 0), 0, 100);
  E.applyCareer(p);
  E.addNews(`"${p.title}" encerra a carreira nos cinemas com ${E.money(p.bo.dom)} no país${p.bo.intlTotal > 0 ? ` e ${E.money(p.bo.intlTotal)} no exterior` : ''}. Resultado: ${p.result}.`, 'boxoffice', { pid: p.id, tone: p.roi >= 1 ? 'good' : 'bad' });
  if (p.roi >= 1.8 && !p.sequelOffered) { p.sequelOffered = true; E.addDecision({ title: `Sequência de "${p.title}"?`, text: 'O sucesso pede continuação. Desenvolver agora mantém o elenco interessado.', options: [{ label: 'Abrir o assistente de continuação', fx: 'openSequel', args: { pid: p.id } }, { label: 'Agora não' }], def: 1, expires: G.t + 8 }); }
};
E.ancillaryMult = y => U.interp([[1950, .15], [1960, .25], [1975, .3], [1980, .5], [1985, .9], [1990, 1.1], [2000, 1.4], [2005, 1.5], [2010, 1.0], [2015, .8], [2020, .7], [2026, .65]], y);
E.ancLabel = y => y < 1980 ? 'Venda para TV' : y < 1998 ? 'VHS e TV' : y < 2010 ? 'DVD, TV paga e TV aberta' : 'Digital, PVOD, TV paga e streaming';
E.tickAncillary = p => {
  if (!p.anc || p.anc.paid >= p.anc.total - 1) return;
  const w = p.anc.total / p.anc.weeks; const amt = Math.min(w, p.anc.total - p.anc.paid);
  p.anc.paid += amt; E.ledgerAdd(amt, 'janelas', null, p.id);
};
E.classify = p => {
  const roi = p.roi, C = p.critic, P = p.audience;
  const loss = (p.cost + (p.release.mktSpent || 0)) - (p.bo.rentals + p.bo.intlRental + (p.anc ? p.anc.total : 0));
  if (roi > 4 && P > 85) return 'Fenômeno';
  if (loss > p.cost && p.cost > E.real(80e6)) return 'Desastre histórico';
  if (C > 85 && roi > 1.5) return 'Aclamado';
  if ((p.bo.legsActual || (p.bo.dom / Math.max(1, p.bo.opening))) > 5 && roi > 1.2) return 'Sleeper hit';
  if (roi > 2 && C < 60) return 'Sucesso comercial';
  if (roi > 2) return 'Sucesso';
  if (C < 30 && P < 50) return 'Massacrado';
  if (roi < 1 && (C > 75 || P > 75) && E.FATES[p.fate] && E.FATES[p.fate].cult) return 'Cult';
  if (roi < .6) return 'Fracasso';
  if (roi > .8 && roi < 1.3 && C >= 50 && C <= 70 && P >= 50 && P <= 70) return 'Morno';
  if (roi >= 1.3) return 'Lucro modesto';
  return 'Prejuízo';
};
// fama e "faísca" de novatos depois de um sucesso
E.applyCareer = p => {
  const success = (p.roi || 1) >= 1.5 || (p.critic || 0) >= 80 || (p.audience || 0) >= 82;
  const fail = (p.roi || 1) < .6 && (p.critic || 50) < 45;
  E.draftPeople(p).forEach(id => {
    const per = E.person(id); if (!per) return; const o = E.po(id);
    const ch = p.chars.find(c => c.actor === id); const w = ch ? E.LEVELS[ch.level || 'coadjuvante'].w / 3 : .8;
    if (success) {
      const gain = (4 + (100 - E.fameNow(per)) / 9) * w;
      o.fameB = (o.fameB || 0) + gain;
      if (per.spark > 80 && E.fameNow(per) < 50) { o.talB = (o.talB || 0) + 6; o.fameB += 8; E.addNews(`Revelação: ${per.name} é a sensação de "${p.title}".`, 'talent', { pid: p.id, tone: 'good' }); }
    } else if (fail) o.fameB = (o.fameB || 0) - 2 * w;
  });
};

// ---------- distribuição internacional ----------
E.intlTerritories = () => D.TERRITORIES.filter(t => t.id !== G.country && E.boxMarket(t.id, E.year()) > 0);
E.intlPotential = (p, terr) => {
  const y = E.year(); const home = D.COUNTRIES[G.country];
  const market = E.boxMarket(terr, y);
  const aw = E.awareness(p) * ((G.country === 'US' ? .7 : .25) + G.repAbroad / 140) * (p.release && p.release.mkt && p.release.mkt.presstour ? 1.25 : 1) * (p.festivalWin ? 1.4 : 1);
  let it = E.interest(p, true) * D.G[p.genre].intl * (home.englishMarket ? 1 : .78) * (.85 + home.intlAppeal * .25);
  if (G.country === 'US') it *= 1.05;
  if ((G.country === 'BR' && terr === 'PT') || (G.country === 'PT' && terr === 'BR')) it *= 1.25;
  if (['MX', 'AR', 'ES'].includes(terr) && G.country === 'MX') it *= 1.2;
  const raw = .07 * Math.pow(U.clamp(aw, .01, .95), 1.5) * Math.pow(it, 3);
  return market * .09 * (1 - Math.exp(-raw / .09));
};
E.offerDistribution = p => {
  p.intlDeals = p.intlDeals || {};
  const terrs = E.intlTerritories();
  terrs.forEach(T => {
    if (G.offices[T.id]) { p.intlDeals[T.id] = { type: 'own' }; return; }
    if (G.outputDeal && G.outputDeal.until > G.t) { p.intlDeals[T.id] = { type: 'output', dist: G.outputDeal.name }; return; }
  });
  const pending = terrs.filter(T => !p.intlDeals[T.id]);
  // reputação no exterior decide quantas ofertas chegam
  const nOffers = Math.min(pending.length, Math.round(1 + G.repAbroad / 12 + (p.q ? p.q.starPower / 30 : 0) + (D.COUNTRIES[G.country].englishMarket ? 3 : 0)));
  U.shuffle(pending.slice()).sort((a, b) => E.boxMarket(b.id, E.year()) - E.boxMarket(a.id, E.year())).slice(0, nOffers).forEach(T => {
    const pot = E.intlPotential(p, T.id) * U.rr(.7, 1.2);
    if (pot < E.real(30000)) return;
    const list = (D.DISTRIBUTORS[T.id] || D.DISTRIBUTORS.ROW).filter(d => E.year() >= d[1] && (!d[2] || E.year() <= d[2]));
    const dist = (U.pick(list) || ['Distribuidora local'])[0];
    const mg = pot * .45 * .75 * U.rr(.35, .55);
    E.addDecision({
      key: 'dist' + p.id + T.id, title: `Oferta de distribuição: ${T.flag} ${T.name}`,
      text: `${dist} oferece garantia mínima de ${E.money(mg)} + 50% do excedente para lançar "${p.title}" em ${T.name}.`,
      options: [{ label: 'Aceitar', fx: 'distDeal', args: { pid: p.id, terr: T.id, dist, mg } }, { label: 'Negociar (+20%)', fx: 'distNegotiate', args: { pid: p.id, terr: T.id, dist, mg } }, { label: 'Recusar' }],
      def: 2, expires: G.t + 5, pid: p.id
    });
  });
};
E.FX.distDeal = a => { const p = G.projects.find(x => x.id === a.pid); if (!p) return; p.intlDeals = p.intlDeals || {}; p.intlDeals[a.terr] = { type: 'mg', dist: a.dist, mg: a.mg }; E.ledgerAdd(a.mg, 'distribuição internacional', `Garantia mínima de ${a.dist}`, p.id); };
E.FX.distNegotiate = a => { if (U.chance(.55)) { a.mg *= 1.2; E.FX.distDeal(a); E.addNews(`${a.dist} aceita a contraproposta.`, 'deal', { tone: 'good' }); } else E.addNews(`${a.dist} desiste da negociação.`, 'deal', { tone: 'bad' }); };
E.startIntl = p => {
  p.bo.intl = {}; p.bo.intlTotal = 0; p.bo.intlRental = 0; p.bo.intlPlan = {};
  Object.entries(p.intlDeals || {}).forEach(([terr, deal]) => {
    const pot = E.intlPotential(p, terr) * (p.audience / 70) * U.lognormal(.3);
    p.bo.intlPlan[terr] = { total: pot, delay: U.ri(0, 3), deal };
  });
};
E.tickIntl = (p, k) => {
  Object.entries(p.bo.intlPlan || {}).forEach(([terr, pl]) => {
    const kk = k - pl.delay; if (kk < 0 || kk > 20) return;
    const legs = p.bo.legsPlanned; const r = U.clamp(1 - 1.55 / legs, .15, .86);
    const w1 = pl.total / legs * 1.55; const g = w1 * Math.pow(r, kk);
    p.bo.intl[terr] = (p.bo.intl[terr] || 0) + g; p.bo.intlTotal += g;
    if (pl.deal.type === 'own' || pl.deal.type === 'output') {
      const rent = g * .45 * (pl.deal.type === 'output' ? .7 : 1);
      p.bo.intlRental += rent; E.ledgerAdd(rent, 'bilheteria internacional', null, p.id);
    }
  });
};
E.settleIntl = p => {
  Object.entries(p.bo.intlPlan || {}).forEach(([terr, pl]) => {
    if (pl.deal.type !== 'mg') return;
    const net = (p.bo.intl[terr] || 0) * .45 * .75;
    const over = Math.max(0, net - pl.deal.mg) * .5;
    p.bo.intlRental += pl.deal.mg + over;
    if (over > 0) E.ledgerAdd(over, 'distribuição internacional', `Excedente de ${pl.deal.dist}`, p.id);
  });
};

// ---------- ranking semanal ----------
E.weeklyChart = () => {
  E.weeklyMarketRefresh();
  const w = E.week(); const rows = [];
  G.weeklyMarket.runs.forEach(r => { const k = w - r.startW; if (k >= 0 && k < r.weeks.length && r.weeks[k] > 1000) rows.push({ title: r.title, studio: r.studio, gross: r.weeks[k] * (1 + (U.hashStr(r.title + w) % 10 - 5) / 100), week: k + 1, total: U.sum(r.weeks.slice(0, k + 1)), real: true }); });
  G.projects.filter(p => p.phase === 'running' && p.outlet === 'cinema' && p.bo && p.bo.weeks.length).forEach(p => {
    const last = p.bo.weeks[p.bo.weeks.length - 1];
    if (last.t === G.t || last.t === G.t - 1) rows.push({ title: p.title, studio: G.company.name, gross: last.gross, week: p.bo.weeks.length, total: p.bo.dom, mine: true, pid: p.id });
  });
  rows.sort((a, b) => b.gross - a.gross);
  return rows.slice(0, 12);
};
