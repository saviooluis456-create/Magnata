/* Magnata — streaming: assinantes por país, catálogo, originais, licenciamento, Top 10 (4 listas), concorrentes reais */
'use strict';

E.STREAM_HITS = D.STREAM_HITS_RAW.trim().split('\n').map((l, i) => { const [title, year, svc, kind, lang, views] = l.split('|'); return { id: 'sh' + i, title, year: +year, svc, kind: kind === 'filme' ? 'film' : 'series', lang, views: +views * 1e6, week: 4 + U.hashStr(title) % 44 }; });
E.PRICE_INDEX = { US: 1.55, UK: 1.2, FR: 1.1, IT: 1.0, KR: .95, PT: .85, MX: .6, BR: .5 };
E.svodStart = c => Math.max(2007, D.COUNTRIES[c].svod - 1);
E.svodPen = (c, y = E.year()) => { const s = D.COUNTRIES[c].svod; if (y < s) return 0; return U.interp([[0, .02], [3, .1], [6, .25], [10, .45], [15, .6], [20, .68], [40, .75]], y - s + (E.week() / 52)); };
E.svodMarket = (c, y = E.year()) => { const pen = E.svodPen(c, y); return E.tvHH(c, y) * pen * (1 + 1.5 * pen); };
E.compStrength = (c, y = E.year()) => D.STREAMERS.filter(s => s.launch[c] && y >= s.launch[c] && y >= s.subs[0][0]).map(s => {
  const subs = U.interp(s.subs, y + E.week() / 52);
  const local = ['globoplay', 'vix', 'tving', 'canalplus', 'britbox'].includes(s.id) ? 2.6 : 1;
  return { id: s.id, name: s.name, color: s.color, str: Math.sqrt(subs) * local * U.clamp((y - s.launch[c] + 1) / 3, .3, 1), subs };
});
E.streamPrice = (c, y = E.year()) => E.real(10.5, y) * (E.PRICE_INDEX[c] || 1) * (G.stream ? G.stream.priceMul : 1);

E.launchStreaming = (name, initial) => {
  const y = E.year();
  if (y < 2007 && !initial) return false;
  if (!initial) { const cost = E.streamLaunchCost(G.country); if (G.cash < cost) return false; E.ledgerAdd(-cost, 'streaming', `Lançamento de ${name}`); }
  G.stream = { name, color: G.company.color, launched: G.t, priceMul: 1, adTier: false, markets: {}, catalog: [], hist: [], top10: null, buzz: 0, mkt: 0 };
  G.stream.markets[G.country] = { launched: G.t, subs: 0 };
  // catálogo inicial de biblioteca (licenciado barato)
  const lib = E.licenseOptions().slice(0, initial ? 8 : 3);
  lib.forEach(o => E.licenseTitle(o, true));
  E.addNews(`${name} é lançado em ${D.COUNTRIES[G.country].name}.`, 'company', { outlet: U.pick(D.OUTLETS.trade) });
  return true;
};
E.streamLaunchCost = c => E.real(18e6) * (E.PRICE_INDEX[c] || 1) * Math.sqrt(E.tvHH(c, E.year()) / 70e6);
E.streamExpand = c => {
  const s = G.stream; if (!s || s.markets[c]) return false;
  if (E.year() < D.COUNTRIES[c].svod - 1) return false;
  const cost = E.streamLaunchCost(c); if (G.cash < cost) return false;
  E.ledgerAdd(-cost, 'streaming', `${s.name} chega a ${D.COUNTRIES[c].name}`);
  s.markets[c] = { launched: G.t, subs: 0 };
  E.addNews(`${s.name} chega a ${D.COUNTRIES[c].name}.`, 'company', { outlet: U.pick(D.OUTLETS.trade) });
  return true;
};

// ---------- catálogo ----------
E.catalogItemFromProject = (p, original) => {
  const q = p.q || E.computeQuality(p); const F = D.F[p.format];
  const appeal = U.clamp(q.entertainment * .7 + q.starPower * .15 + (p.critic ? (p.critic - 50) * .15 : 0) + Math.min(10, (p.hype || 0) / 6) + 5, 5, 98);
  const lang = (D.COUNTRIES[G.country].englishMarket ? 'en' : 'non');
  return { id: U.uid('ci'), title: p.title, kind: F.kind === 'film' ? 'film' : 'series', lang, src: original ? 'original' : 'own', pid: p.id, appeal, runtimeH: F.kind === 'film' ? p.runtime / 60 : p.eps * p.runtime / 60, eps: F.kind === 'film' ? 1 : p.eps, epsOut: F.kind === 'film' ? 1 : (p.releaseStyle === 'weekly' ? Math.min(3, p.eps) : p.releaseStyle === 'two' ? Math.ceil(p.eps / 2) : p.eps), style: p.releaseStyle, added: G.t, expires: 0, views: [], total: 0, genre: p.genre };
};
E.streamRelease = (p, opts = {}) => {
  if (!G.stream) return null;
  const it = E.catalogItemFromProject(p, true);
  G.stream.catalog.unshift(it);
  p.phase = 'running'; p.outlet = 'streaming'; p.streamItem = it.id; p.airStart = G.t; p.views = [];
  const mkt = opts.mkt || 0; if (mkt > 0) { E.ledgerAdd(-mkt, 'marketing', `Campanha de "${p.title}"`, p.id); it.mktBoost = Math.min(.5, mkt / Math.max(1, E.real(5e6))); }
  E.reviewScores(Object.assign(p, { fate: p.fate || E.assignFate(p) }));
  it.appeal = U.clamp(it.appeal + (p.audience - 60) * .15, 5, 98);
  E.addNews(`${G.stream.name} lança "${p.title}"${it.style === 'weekly' ? ' (episódios semanais)' : ''}. Crítica: ${p.critic}/100.`, 'stream', { pid: p.id, outlet: U.pick(D.OUTLETS.trade) });
  return it;
};
E.addLibrary = p => { if (!G.stream || G.stream.catalog.some(x => x.pid === p.id)) return; const it = E.catalogItemFromProject(p, false); it.added = G.t; G.stream.catalog.push(it); };
E.licenseOptions = () => {
  const y = E.year(); const out = [];
  E.cannedAvailable().filter(c => c.type !== 'reality').slice(-80).forEach(c => out.push({ key: c.id, title: c.title, kind: 'series', lang: c.origin === 'US' || c.origin === 'UK' ? 'en' : 'non', appeal: E.cannedAppeal(c), runtimeH: c.eps * .6, eps: c.eps, year: c.year, origin: c.origin }));
  E.realFilms().filter(f => f.year <= y - 1 && f.year >= y - 40).forEach(f => out.push({ key: f.id, title: f.title, kind: 'film', lang: f.country === 'US' || f.country === 'UK' ? 'en' : 'non', appeal: U.clamp(35 + Math.log10(Math.max(1e5, f.ww)) * 5 - (y - f.year) * .4 + (f.critic - 60) * .2, 15, 92), runtimeH: 2, eps: 1, year: f.year, origin: f.country }));
  const owned = new Set((G.stream ? G.stream.catalog : []).map(x => x.key));
  return out.filter(o => !owned.has(o.key)).map(o => Object.assign(o, { price: E.licensePrice(o) })).sort((a, b) => b.appeal - a.appeal);
};
E.licensePrice = o => {
  const subs = G.stream ? E.streamSubs() : 0;
  const scale = Math.pow(1 + subs / 5e6, .55);
  return E.real(o.kind === 'film' ? 120000 : 9000 * o.eps) * Math.pow(o.appeal / 50, 2.4) * scale * (o.lang === 'en' ? 1.2 : 1);
};
E.licenseTitle = (o, free) => {
  if (!free) { if (G.cash < o.price) return false; E.ledgerAdd(-o.price, 'licenciamento', `Licença: "${o.title}" (3 anos)`); }
  G.stream.catalog.push({ id: U.uid('ci'), key: o.key, title: o.title, kind: o.kind, lang: o.lang, src: 'lic', appeal: o.appeal, runtimeH: o.runtimeH, eps: o.eps, epsOut: o.eps, added: G.t - 30, expires: G.t + 156, views: [], total: 0 });
  return true;
};
E.streamSubs = () => G.stream ? U.sum(Object.values(G.stream.markets), m => m.subs) : 0;
E.itemFresh = (it) => {
  const age = G.t - it.added;
  if (it.src === 'lic' || it.src === 'own') return .3;
  const half = it.style === 'weekly' ? 10 : 4;
  return .25 + .75 * Math.exp(-Math.max(0, age) / half);
};
E.catalogValue = () => {
  let v = 0;
  G.stream.catalog.forEach(it => { v += Math.pow(it.appeal / 50, 2) * 50 * E.itemFresh(it) * (it.kind === 'series' ? 1.4 : 1); });
  return v;
};
E.playerStrength = (c) => {
  const s = G.stream; const cv = E.catalogValue();
  const priceEff = Math.pow(s.priceMul, -1.3);
  const local = G.stream.catalog.filter(it => it.lang === (D.COUNTRIES[c].englishMarket ? 'en' : 'non')).length > 5 ? 1.1 : 1;
  const age = U.clamp((G.t - s.markets[c].launched) / 52 + .3, .3, 1);
  return Math.sqrt(cv) * .2 * priceEff * local * age * (s.adTier ? 1.1 : 1) * (1 + Math.min(.5, s.buzz)) * (1 + Math.min(.3, s.mkt));
};

// ---------- semana ----------
E.tickStreaming = () => {
  const s = G.stream; if (!s) return;
  const y = E.year(); let rev = 0, subsTot = 0;
  Object.entries(s.markets).forEach(([c, m]) => {
    const market = E.svodMarket(c, y);
    const comp = E.compStrength(c, y); const mine = E.playerStrength(c);
    const target = market * mine / (mine + U.sum(comp, x => x.str) + .01);
    const prev = m.subs;
    m.subs = Math.max(0, m.subs + (target - m.subs) * .07);
    m.churn = U.clamp(.022 + Math.max(0, s.priceMul - 1) * .04 + (m.subs > target ? .015 : 0) - Math.min(.008, s.buzz * .02), .01, .12);
    m.net = m.subs - prev;
    const price = E.streamPrice(c, y);
    rev += m.subs * price * 12 / 52 * .88;
    if (s.adTier) rev += m.subs * .35 * E.real(3.5) * 12 / 52;
    subsTot += m.subs;
  });
  E.ledgerAdd(rev, 'assinaturas');
  const ops = E.real(350000) + subsTot * E.real(.55) * 12 / 52;
  E.ledgerAdd(-ops, 'operação do streaming');
  s.buzz *= .85; s.mkt *= .9;
  // visualizações do catálogo
  const hours = subsTot * 11;
  const w = s.catalog.map(it => Math.pow(it.appeal / 50, 3) * Math.pow(E.itemFresh(it), 1.6) * (1 + (it.mktBoost || 0) * Math.exp(-(G.t - it.added) / 3)));
  const W = U.sum(w) + 1e-9;
  s.catalog.forEach((it, i) => {
    let hShare = hours * w[i] / W;
    if (it.style === 'weekly' && it.epsOut < it.eps) { it.epsOut = Math.min(it.eps, it.epsOut + 1); }
    if (it.style === 'two' && it.epsOut < it.eps && G.t - it.added >= 4) it.epsOut = it.eps;
    const rh = it.runtimeH * (it.epsOut / Math.max(1, it.eps));
    const views = hShare / Math.max(.5, rh);
    it.views.push(Math.round(views)); if (it.views.length > 104) it.views.shift();
    it.total += views; it.lastViews = views; it.lastHours = hShare;
    if (it.pid) { const p = G.projects.find(x => x.id === it.pid); if (p && p.phase === 'running' && p.outlet === 'streaming') { p.views = p.views || []; p.views.push(Math.round(views)); if (G.t - it.added > 26) E.streamEndRun(p, it); } }
    if (it.src === 'original' && G.t - it.added <= 4 && views > 3e6 && !it.hitNews) { it.hitNews = true; s.buzz += .15; E.addNews(`"${it.title}" é um fenômeno: ${U.compact(views)} de visualizações na semana.`, 'stream', { tone: 'good', outlet: U.pick(D.OUTLETS.trade) }); }
  });
  // licenças vencidas
  const expired = s.catalog.filter(it => it.expires && it.expires <= G.t);
  if (expired.length) { s.catalog = s.catalog.filter(it => !(it.expires && it.expires <= G.t)); E.addNews(`${expired.length} título(s) saíram do catálogo do ${s.name} (fim da licença).`, 'stream', { toast: false }); }
  s.top10 = E.computeTop10();
  const mineTop = [].concat(...Object.values(s.top10)).filter(r => r.mine && r.rank === 1);
  mineTop.forEach(r => { const it = s.catalog.find(x => x.id === r.id); if (it && !it.no1) { it.no1 = true; s.buzz += .1; E.addNews(`"${r.title}" é o nº 1 do Top 10 global (${r.listName}).`, 'stream', { tone: 'good' }); } });
  s.hist.push({ t: G.t, subs: subsTot, rev, ops, catalog: s.catalog.length });
  if (s.hist.length > 520) s.hist.shift();
};
E.streamEndRun = (p, it) => {
  p.phase = 'done';
  p.totalViews = it.total;
  const rel = it.total / Math.max(1, E.streamSubs() * 1.2);
  p.result = rel > 1.2 ? 'Fenômeno global' : rel > .6 ? 'Sucesso no streaming' : rel > .25 ? 'Desempenho regular' : 'Pouco assistido';
  p.roi = Math.max(.3, rel * 2);
  E.repAdd(U.clamp((rel - .5) * 6, -4, 8));
  E.applyCareer(p);
  E.addNews(`Balanço: "${p.title}" somou ${U.compact(it.total)} visualizações em 6 meses. ${p.result}.`, 'stream', { pid: p.id, tone: rel > .5 ? 'good' : 'bad' });
  if (rel > .8 && D.F[p.format].kind === 'series') E.addDecision({ title: `Renovar "${p.title}"?`, text: 'A série foi bem: renovar para nova temporada?', options: [{ label: 'Renovar (abrir assistente)', fx: 'openSequel', args: { pid: p.id } }, { label: 'Cancelar a série' }], def: 1, expires: G.t + 8 });
};
// Top 10 global: Filmes (inglês), Filmes (outras línguas), Séries (inglês), Séries (outras línguas)
E.TOP_LISTS = [['filmEN', 'Filmes (inglês)', 'film', 'en'], ['filmNON', 'Filmes (outras línguas)', 'film', 'non'], ['seriesEN', 'Séries (inglês)', 'series', 'en'], ['seriesNON', 'Séries (outras línguas)', 'series', 'non']];
E.computeTop10 = () => {
  const y = E.year(), w = E.week(); const rows = [];
  E.STREAM_HITS.forEach(h => {
    const k = (y - h.year) * 52 + w - h.week; if (k < 0 || k > 10) return;
    rows.push({ title: h.title, svc: (D.STREAMERS.find(s => s.id === h.svc) || {}).name || h.svc, kind: h.kind, lang: h.lang, views: h.views * Math.pow(.72, k) * (1 + (U.hashStr(h.title + G.t) % 7 - 3) / 100), week: k + 1 });
  });
  // filmes recém-chegados ao streaming e enlatados populares preenchem as listas
  E.realFilms().filter(f => f.year === y - 1 || (f.year === y && f.month <= Math.max(1, E.monthOf(G.t) - 3))).forEach(f => {
    const k = ((U.hashStr(f.title) % 20) + w) % 20; if (k > 6) return;
    const comp = E.compStrength('US', y); if (!comp.length) return;
    const svc = comp[U.hashStr(f.title) % comp.length].name;
    rows.push({ title: f.title, svc, kind: 'film', lang: f.country === 'US' || f.country === 'UK' ? 'en' : 'non', views: Math.max(.6e6, f.ww / 1e8 * 2.2e6) * Math.pow(.75, k), week: k + 1 });
  });
  D.CANNED.filter(c => c.year <= y && c.year >= y - 30 && c.appeal >= 70).forEach(c => {
    const k = ((U.hashStr(c.title + y) % 30) + w) % 30; if (k > 4) return;
    const comp = E.compStrength('US', y); if (!comp.length) return;
    rows.push({ title: c.title, svc: comp[U.hashStr(c.title) % comp.length].name, kind: 'series', lang: c.origin === 'US' || c.origin === 'UK' ? 'en' : 'non', views: c.appeal * 4e4 * (1 + k * .1), week: k + 1 });
  });
  if (G.stream) G.stream.catalog.forEach(it => { if (it.lastViews > 2e5) rows.push({ id: it.id, title: it.title, svc: G.stream.name, kind: it.kind, lang: it.lang, views: it.lastViews, mine: true, week: Math.max(1, G.t - it.added + 1) }); });
  // produções próprias vendidas a outros streamings
  G.projects.filter(p => p.extStream && p.phase === 'running').forEach(p => { const v = p.extViews && p.extViews[p.extViews.length - 1]; if (v) rows.push({ title: p.title, svc: p.extStream, kind: D.F[p.format].kind === 'film' ? 'film' : 'series', lang: D.COUNTRIES[G.country].englishMarket ? 'en' : 'non', views: v, mine: true, week: p.extViews.length }); });
  const out = {};
  E.TOP_LISTS.forEach(([id, name, kind, lang]) => {
    out[id] = rows.filter(r => r.kind === kind && r.lang === lang).sort((a, b) => b.views - a.views).slice(0, 10).map((r, i) => Object.assign({}, r, { rank: i + 1, listName: name }));
  });
  return out;
};
