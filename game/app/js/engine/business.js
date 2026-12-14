/* Magnata — negócios: finanças, empréstimos, investidores, IPO, impostos, escritórios, produtora (pitches), autor, heróis, mundo e o relógio semanal */
'use strict';

// ---------- obras e personagens ----------
E.IPS = D.IP_RAW.trim().split('\n').map((l, i) => {
  const [title, author, year, type, genre, fame, sold, chars, vols] = l.split('|');
  let soldTo = null, soldYear = 0; if (sold) { const k = sold.lastIndexOf(':'); soldTo = sold.slice(0, k); soldYear = +sold.slice(k + 1); }
  return { id: 'ip' + i, title, author, year: +year, type, genre: D.G[genre] ? genre : 'drama', fame: +fame, soldTo, soldYear, chars: chars ? chars.split(',') : [], vols: +vols || 1 };
});
E.ipById = id => E.IPS.find(x => x.id === id);
E.ipAvailable = (ip, y = E.year()) => y >= ip.year && !(ip.soldTo && y >= ip.soldYear) && !(G.ips[ip.id] && G.ips[ip.id].until > G.t);
E.ipOwned = ip => G.ips[ip.id] && G.ips[ip.id].until > G.t;
E.ipPrice = ip => { const age = E.year() - ip.year; return E.real(40000 + Math.pow(ip.fame / 100, 3) * 9e6) * (age > 70 ? .15 : 1) * (G.country === 'US' ? 1.4 : 1); };
E.buyIP = id => { const ip = E.ipById(id); if (!ip || !E.ipAvailable(ip)) return false; const pr = E.ipPrice(ip); if (G.cash < pr) return false; E.ledgerAdd(-pr, 'direitos', `Direitos de "${ip.title}"`); G.ips[id] = { t: G.t, until: G.t + 52 * 7 }; E.addNews(`${G.company.name} compra os direitos de "${ip.title}", de ${ip.author}.`, 'deal', { outlet: U.pick(D.OUTLETS.trade) }); return true; };
E.HEROES = D.HEROES_RAW.trim().split('\n').map((l, i) => { const [name, uni, type, team, fame, debut, cgi, actor] = l.split('|'); return { id: 'h' + i, name, uni, type, team, fame: +fame, debut: +debut, cgi: +cgi, actor }; });
E.heroByName = n => E.HEROES.find(h => h.name === n);
E.ARCS = D.ARCS_RAW.trim().split('\n').map((l, i) => { const [name, uni, year, fmt, chars] = l.split('|'); return { id: 'arc' + i, name, uni, year: +year, fmt, chars: chars.split(',') }; });

// ---------- lançamento central ----------
E.launchProject = (p, outlet, o = {}) => {
  if (outlet === 'cinema') { E.planRelease(p, o.release); E.confirmRelease(p); return true; }
  if (outlet === 'tv') {
    if (!G.tv) return false; const id = E.tvFromProject(p);
    if (o.slots) o.slots.forEach(([dk, hi]) => E.tvPlace(dk, hi, id));
    E.addNews(`Estreia na ${G.tv.name}: "${p.title}".`, 'tv', { pid: p.id, outlet: U.pick(D.OUTLETS[G.country] || D.OUTLETS.trade) });
    if (!p.critic) E.reviewScores(Object.assign(p, { fate: p.fate || E.assignFate(p) }));
    return true;
  }
  if (outlet === 'streaming') { if (!G.stream) return false; E.streamRelease(p, o); return true; }
  if (outlet === 'sell') return E.sellProject(p, o.buyer);
  return false;
};
E.autoLaunch = p => {
  if (p.autoOutlet === 'tv' && G.tv) { const id = E.tvFromProject(p); E.tvAutoPlace(p, id); }
  else if (p.autoOutlet === 'streaming' && G.stream) E.streamRelease(p);
  else if (p.autoOutlet === 'cinema') { E.planRelease(p, { t: G.t + 6 }); E.confirmRelease(p); }
};
E.tvAutoPlace = (p, id) => {
  const type = E.formatToTvType(p.format);
  const best = { novela: [21, ['wd', 'sa']], telejornal: [20, ['wd', 'sa']], reality: [22, ['wd', 'sa', 'su']], auditorio: [17, ['su']], talk: [23, ['wd']], humor: [22, ['sa']], infantil: [9, ['wd']], serie: [22, ['wd']], filme: [21, ['su']] }[type] || [21, ['wd']];
  const hi = D.HOURS.indexOf(best[0]); best[1].forEach(dk => E.tvPlace(dk, hi, id));
};
// valor de licença para vender a outra emissora/streaming
E.buyersFor = p => {
  const y = E.year(); const F = D.F[p.format]; const out = [];
  if (F.outlets.includes('tv') || F.kind === 'film') E.rivalChannels(G.country, y).forEach(c => out.push({ name: c.name, type: 'tv', str: c.str }));
  if (y >= 2007) E.compStrength(G.country, y).forEach(s => out.push({ name: s.name, type: 'stream', str: s.str * 3 }));
  if (F.outlets.includes('paytv') && y >= D.COUNTRIES[G.country].pay) D.PAYCHANNELS.slice(0, 8).forEach((n, i) => { if ((n === 'HBO' && y >= 1972) || i > 0) out.push({ name: n, type: 'paytv', str: 20 + (U.hashStr(n) % 20) }); });
  return out.slice(0, 14);
};
E.saleValue = (p, b) => {
  const q = p.q || E.computeQuality(p);
  const base = p.cost * (b.type === 'stream' ? 1.25 : b.type === 'tv' ? 1.08 : .9);
  return base * U.clamp((q.entertainment + q.artistic) / 120, .4, 1.35) * (.85 + b.str / 250) * (.9 + G.reputation / 500);
};
E.sellProject = (p, buyerName) => {
  const b = E.buyersFor(p).find(x => x.name === buyerName); if (!b) return false;
  const v = E.saleValue(p, b);
  E.ledgerAdd(v, 'vendas e licenças', `Venda de "${p.title}" para ${b.name}`, p.id);
  p.soldTo = b.name; p.outlet = b.type; p.phase = 'running'; p.airStart = G.t;
  if (!p.critic) E.reviewScores(Object.assign(p, { fate: p.fate || E.assignFate(p) }));
  E.extStart(p, b);
  E.addNews(`${b.name} compra "${p.title}" de ${G.company.name}.`, 'deal', { pid: p.id, outlet: U.pick(D.OUTLETS.trade) });
  return true;
};

// ---------- produtora: pedidos de compradores ----------
E.genPitch = () => {
  const y = E.year(); const types = [];
  const ch = E.rivalChannels(G.country, y); if (E.hasTV(G.country, y) && ch.length) types.push('tv', 'tv');
  const st = y >= 2007 ? E.compStrength(G.country, y) : []; if (st.length) types.push('stream', 'stream');
  types.push('studio');
  const t = U.pick(types);
  let buyer, format, slot = null;
  if (t === 'tv') { buyer = U.wpick(ch, c => c.str).name; format = U.wpick(['novela', 'serie', 'minisserie', 'reality', 'humor', 'auditorio', 'infantil', 'talk'], f => ({ novela: G.country === 'BR' || G.country === 'MX' ? 5 : 1, serie: 3, minisserie: 2, reality: y >= 2000 ? 2 : .2 })[f] || 1); slot = format === 'novela' ? U.pick([18, 19, 21]) : U.pick([20, 21, 22]); }
  else if (t === 'stream') { buyer = U.wpick(st, s => s.str).name; format = U.pick(['serie', 'serie', 'minisserie', 'filme', 'docserie', 'animada', 'reality']); }
  else { const studios = D.STUDIOS.filter(s => y >= s.from && (s.c === G.country || s.c === 'US')); buyer = (U.pick(studios) || D.STUDIOS[0]).name; format = 'filme'; }
  const genre = format === 'novela' ? 'drama' : U.wpick(D.GENRES, g => E.genrePop(g.id, y)).id;
  const tier = U.pick(['baixo', 'medio', 'medio', 'alto']);
  const [lo, hi] = E.tierRange(tier, format);
  const budget = U.rr(lo, hi);
  const fee = U.rr(.08, .16) * (1 + G.reputation / 200);
  const asks = ['com elenco conhecido', 'para o público jovem', 'com apelo internacional', 'de época', 'baseada em fatos reais', 'com orçamento enxuto', 'para disputar prêmios', 'para a família toda'];
  return { id: U.uid('pi'), t: G.t, buyer, type: t, format, genre, tier, budget, fee, slot, deadline: G.t + U.ri(4, 10), ask: U.pick(asks), text: `${buyer} procura ${D.F[format].name.toLowerCase()} de ${D.G[genre].name.toLowerCase()} ${U.pick(asks)}${slot ? ` (faixa das ${slot}h)` : ''}.` };
};
E.tickPitches = () => {
  if (!['producer', 'author', 'studio'].includes(G.mode)) return;
  G.pitches = G.pitches.filter(p => p.deadline > G.t && !p.taken);
  const rate = G.mode === 'producer' ? .35 : G.mode === 'author' ? .18 : .06;
  if (G.pitches.length < 6 && U.chance(rate)) {
    const p = E.genPitch();
    if (G.mode === 'author' && !['novela', 'serie', 'minisserie'].includes(p.format)) return;
    G.pitches.unshift(p);
    if (G.mode !== 'studio') E.addNews('Novo pedido: ' + p.text, 'deal', { toast: G.mode !== 'studio' });
  }
};
E.acceptPitch = id => { const pi = G.pitches.find(x => x.id === id); if (pi) pi.taken = true; return pi; };
// chamado quando uma produção encomendada começa (produtora recebe metade da taxa)
E.onProjectStart = p => {
  if (p.owner !== 'buyer' || !p.pitch) return;
  const fee = p.cost * p.pitch.fee;
  p.producerFee = fee;
  E.realLedger(fee * .5, 'taxa de produção', `Taxa de produção (1ª parcela): "${p.title}"`, p.id);
};
E.deliverToBuyer = p => {
  const pi = p.pitch || { buyer: p.buyerName || 'Comprador', type: 'tv', fee: .1 };
  if (p.producerFee) E.realLedger(p.producerFee * .5, 'taxa de produção', `Taxa de produção (entrega): "${p.title}"`, p.id);
  const rel = G.buyersRel[pi.buyer] || 0;
  G.buyersRel[pi.buyer] = U.clamp(rel + (p.q.artistic > 65 ? 4 : p.q.artistic < 45 ? -6 : 1), -30, 50);
  p.soldTo = pi.buyer;
  if (pi.type === 'studio') { p.extCinema = true; E.planRelease(p, { t: G.t + 6, size: p.budget > E.real(40e6) ? 'wide' : 'medium', mkt: { trailer: true, posters: true, tvads: E.hasTV(G.country, E.year()), teaser: E.year() >= 1960 } }); E.confirmRelease(p); }
  else E.extStart(p, { name: pi.buyer, type: pi.type, slot: pi.slot });
  E.addNews(`"${p.title}" é entregue a ${pi.buyer}.`, 'deal', { pid: p.id, tone: 'good' });
};
// exibição externa (emissora ou streaming de terceiros): simula audiência/visualizações
E.extStart = (p, b) => {
  if (!p.critic) E.reviewScores(Object.assign(p, { fate: p.fate || E.assignFate(p) }));
  p.phase = 'running'; p.airStart = G.t;
  const F = D.F[p.format];
  if (b.type === 'stream') { p.extStream = b.name; p.extViews = []; p.extWeeks = 0; }
  else { p.extTV = { ch: b.name, slot: b.slot || (F.kind === 'novela' ? 21 : 22), weeks: F.kind === 'novela' ? Math.ceil(p.eps / 6) : F.kind === 'show' ? Math.min(40, Math.ceil(p.eps / 5)) : F.kind === 'film' ? 1 : Math.max(1, p.eps) }; p.ratings = []; }
};
E.tickExternal = p => {
  if (p.phase !== 'running') return;
  const q = p.q; const aud = (p.audience || q.entertainment);
  if (p.extStream) {
    p.extWeeks++;
    const comp = E.compStrength(G.country === 'US' ? 'US' : G.country, E.year()).find(s => s.name === p.extStream);
    const subs = comp ? comp.subs * 1e6 : 5e6;
    const peak = subs * .035 * Math.pow(aud / 60, 3) * (p.hype ? 1 + p.hype / 200 : 1);
    const v = peak * Math.exp(-(p.extWeeks - 1) / 3.5) * U.rr(.9, 1.1);
    p.extViews.push(Math.round(v));
    if (p.extWeeks >= 12) E.extEnd(p, U.sum(p.extViews) / Math.max(1, subs * .08));
  } else if (p.extTV) {
    const type = E.formatToTvType(p.format);
    const bench = E.slotBenchmark(type) * (p.extTV.slot >= 20 ? 1.3 : .9);
    const ch = E.rivalChannels().find(c => c.name === p.extTV.ch); const chF = ch ? .6 + ch.str / 100 : 1;
    const n = p.ratings.length; const final = n >= p.extTV.weeks - 1 ? 1.25 : 1;
    let pts = bench * chF * Math.pow(aud / 62, 1.6) * final * U.rr(.92, 1.08) * (p.authorBoost || 1);
    p.ratings.push(+pts.toFixed(2));
    if (G.mode === 'author' && p.writer === 'c_me') E.authorWeek(p, pts, bench * chF);
    if (p.ratings.length >= p.extTV.weeks) E.extEnd(p, U.avg(p.ratings) / Math.max(.3, bench * chF));
  }
};
E.extEnd = (p, rel) => {
  p.phase = 'done'; p.extRel = rel;
  p.result = rel > 1.6 ? 'Fenômeno' : rel > 1.15 ? 'Sucesso' : rel > .85 ? 'Regular' : 'Fracasso';
  p.roi = rel * 1.2;
  const bonus = rel > 1.1 ? p.cost * .05 * Math.min(3, rel) : 0;
  if (bonus > 0 && (p.owner === 'buyer' || G.mode === 'author')) E.realLedger(bonus, 'bônus de desempenho', `Bônus de desempenho: "${p.title}"`, p.id);
  if (p.soldTo) G.buyersRel[p.soldTo] = U.clamp((G.buyersRel[p.soldTo] || 0) + (rel - 1) * 10, -30, 50);
  E.repAdd(U.clamp((rel - 1) * 7, -5, 8));
  E.applyCareer(p);
  const tvTxt = p.ratings && p.ratings.length ? ` Média de ${U.avg(p.ratings).toFixed(1)} pontos.` : p.extViews ? ` ${U.compact(U.sum(p.extViews))} visualizações.` : '';
  E.addNews(`Fim de "${p.title}" em ${p.soldTo || p.extStream || (p.extTV && p.extTV.ch)}.${tvTxt} ${p.result}.`, 'deal', { pid: p.id, tone: rel >= 1 ? 'good' : 'bad' });
  if (G.mode === 'author' && p.writer === 'c_me') E.authorEnd(p, rel);
};

// ledger que ignora o "filtro do comprador" (pagamentos reais à produtora)
E.realLedger = (amount, cat, desc, pid) => E._ledger(amount, cat, desc, pid);
E._ledger = E.ledgerAdd;
E.ledgerAdd = (amount, cat, desc, pid) => {
  if (pid) {
    const p = G.projects.find(x => x.id === pid);
    if (p && p.owner === 'buyer') { p.extMoney = p.extMoney || { rev: 0, cost: 0 }; if (amount >= 0) p.extMoney.rev += amount; else p.extMoney.cost -= amount; return; }
  }
  E._ledger(amount, cat, desc, pid);
};

// ---------- modo autor ----------
E.initAuthor = (o) => {
  const me = { id: 'c_me', real: false, custom: true, name: o.founder && o.founder !== 'Você' ? o.founder : (o.authorName || 'Você'), g: o.gender || 'm', c: G.country, by: E.year() - 28, dy: 0, roles: 'NW', fame: 12, talent: 58, spark: 80, genres: ['novela', 'drama', 'romance'], debut: E.year() };
  G.custom.c_me = me;
  G.author = { me: 'c_me', contract: null, works: [], skill: 58, requests: 0, offers: [] };
  G.company.founder = me.name;
};
E.authorChannels = () => E.rivalChannels(G.country, E.year()).filter(c => c.str > 12);
E.authorPitch = (d, chName) => {
  // a emissora avalia a sinopse e a fama do autor
  const ch = E.authorChannels().find(c => c.name === chName); if (!ch) return { ok: false };
  const me = E.person('c_me'); const text = E.analyzeText([d.synopsis, d.script].join('\n'), d.genre, d.format);
  const score = text.score * .55 + E.talentNow(me) * .3 + E.fameNow(me) * .25 + (G.buyersRel[chName] || 0) * .3;
  const need = 40 + ch.str * .35;
  const ok = score + U.normal(0, 6) >= need;
  return { ok, score: Math.round(score), need: Math.round(need), text };
};
E.authorWeek = (p, pts, bench) => {
  const me = E.person('c_me');
  const fee = E.fee(me, 'chapter', 'N') * 6;
  E.realLedger(fee, 'salário de autor', null, null);
  // pedidos da emissora durante a exibição
  if (U.chance(.08)) {
    const low = pts < bench * .9;
    const reqs = low
      ? [['A emissora exige mais ação e um vilão mais forte.', 'Aceitar e reescrever', 'authorObey', 'Defender sua visão', 'authorRefuse']]
      : [['A emissora quer esticar a trama do casal protagonista.', 'Esticar', 'authorObey', 'Manter o plano', 'authorRefuse']];
    if (G.country === 'BR' && E.year() >= 1968 && E.year() <= 1985) reqs.push(['A censura federal manda cortar cenas do próximo capítulo.', 'Cortar as cenas', 'authorObey', 'Reescrever com metáforas', 'authorMeta']);
    const r = U.pick(reqs);
    E.addDecision({ title: `Pedido da emissora: "${p.title}"`, text: r[0], options: [{ label: r[1], fx: r[2], args: { pid: p.id } }, { label: r[3], fx: r[4], args: { pid: p.id } }], def: 0, pid: p.id, expires: G.t + 2 });
  }
};
E.FX.authorObey = a => { const p = G.projects.find(x => x.id === a.pid); if (!p) return; p.authorBoost = (p.authorBoost || 1) * U.rr(.97, 1.1); G.buyersRel[p.soldTo] = (G.buyersRel[p.soldTo] || 0) + 2; };
E.FX.authorRefuse = a => { const p = G.projects.find(x => x.id === a.pid); if (!p) return; p.authorBoost = (p.authorBoost || 1) * U.rr(.9, 1.15); G.buyersRel[p.soldTo] = (G.buyersRel[p.soldTo] || 0) - 3; };
E.FX.authorMeta = a => { const p = G.projects.find(x => x.id === a.pid); if (!p) return; if (U.chance(.6)) { p.authorBoost = (p.authorBoost || 1) * 1.08; E.addNews(`Metáforas de "${p.title}" driblam a censura e viram assunto.`, 'tv', { tone: 'good' }); } else { p.authorBoost = (p.authorBoost || 1) * .9; E.addNews(`Censura veta capítulo de "${p.title}".`, 'tv', { tone: 'bad' }); } };
E.authorEnd = (p, rel) => {
  const o = E.po('c_me');
  o.fameB = (o.fameB || 0) + U.clamp((rel - .8) * 14, -4, 18);
  o.talB = (o.talB || 0) + 1.5;
  G.author.works.push(p.id);
  if (rel > 1.15 && !G.author.contract) {
    const ch = p.soldTo; const fee = E.fee(E.person('c_me'), 'chapter', 'N') * 6 * 52 * .4;
    E.addDecision({ title: `${ch} oferece contrato de exclusividade`, text: `Luvas de ${E.money(fee)} e prioridade para suas próximas sinopses na faixa nobre.`, options: [{ label: 'Assinar', fx: 'authorContract', args: { ch, fee } }, { label: 'Seguir independente' }], def: 1, expires: G.t + 6 });
  }
};
E.FX.authorContract = a => { G.author.contract = { ch: a.ch, until: G.t + 52 * 3 }; E.realLedger(a.fee, 'contrato', `Luvas de exclusividade com ${a.ch}`); G.buyersRel[a.ch] = (G.buyersRel[a.ch] || 0) + 15; E.addNews(`Você assina contrato de exclusividade com ${a.ch}.`, 'company', { tone: 'good' }); };
E.authorStart = (d, chName, slot) => {
  // a emissora produz; o jogador é o autor
  d.writer = 'c_me';
  // a emissora escala direção e elenco conforme o seu porte
  const ch = E.authorChannels().find(c => c.name === chName); const minFame = ch ? Math.round(ch.str * .45) : 20;
  if (!d.director) { const s = E.suggest('D', d, { limit: 3, minFame: minFame * .6 }); if (s[0]) d.director = s[0].p.id; }
  const have = d.chars.filter(c => c.actor).length;
  if (have < 6) {
    const cands = E.suggest('A', d, { limit: 14, minFame, country: G.country });
    d.chars.forEach(c => { if (!c.actor) { const pick = cands.find(x => !E.draftPeople(d).includes(x.p.id) && (!c.g || x.p.g === c.g)); if (pick) c.actor = pick.p.id; } });
    let i = 0; while (d.chars.filter(c => c.actor).length < 6 && i < cands.length) { const x = cands[i++]; if (!E.draftPeople(d).includes(x.p.id)) d.chars.push({ name: 'Personagem ' + (d.chars.length + 1), actor: x.p.id, g: x.p.g, level: d.chars.length < 2 ? 'protagonista' : 'coadjuvante' }); }
  }
  const p = E.startProduction(d);
  p.owner = 'buyer'; p.pitch = { buyer: chName, type: 'tv', fee: 0, slot }; p.buyerName = chName;
  return p;
};

// ---------- modo heróis ----------
E.LICENSED_OUT = [['Homem-Aranha', 'Sony Pictures', 1999, 9999], ['Wolverine', '20th Century Fox', 1994, 2019], ['Professor Xavier', '20th Century Fox', 1994, 2019], ['Ciclope', '20th Century Fox', 1994, 2019], ['Tempestade', '20th Century Fox', 1994, 2019], ['Jean Grey', '20th Century Fox', 1994, 2019], ['Magneto', '20th Century Fox', 1994, 2019], ['Deadpool', '20th Century Fox', 1994, 2019], ['Quarteto Fantástico', '20th Century Fox', 1994, 2019], ['Hulk', 'Universal Pictures', 1990, 2099]];
E.initHeroes = (o) => {
  const uni = o.universe || 'Marvel';
  G.heroes = { uni, momentum: 0, fatigue: 0, chars: {}, films: [], universeName: uni === 'Marvel' ? 'Universo Cinematográfico' : 'Universo Expandido' };
  E.HEROES.filter(h => h.uni === uni).forEach(h => {
    const lo = E.LICENSED_OUT.find(l => l[0] === h.name);
    G.heroes.chars[h.name] = { appearances: 0, fameB: 0, licensed: lo && E.year() >= lo[2] && E.year() <= lo[3] ? lo[1] : null };
  });
  G.reputation = 30;
};
E.heroesAvailable = () => G.heroes ? E.HEROES.filter(h => h.uni === G.heroes.uni && E.year() >= h.debut) : [];
E.heroFame = h => U.clamp(h.fame * (E.year() < 1978 ? .7 : 1) + ((G.heroes && G.heroes.chars[h.name]) ? G.heroes.chars[h.name].fameB : 0), 1, 100);
E.tickHeroes = () => {
  const H = G.heroes; if (!H) return;
  // licenciamento de produtos (merchandising) dos personagens
  const fameSum = U.sum(Object.keys(H.chars), n => { const h = E.heroByName(n); return h && E.year() >= h.debut ? Math.pow(E.heroFame(h) / 100, 3) : 0; });
  E.ledgerAdd(E.real(9000) * fameSum * (1 + H.momentum / 50), 'licenciamento de produtos');
  // personagens licenciados a outros estúdios pagam royalties
  const lic = Object.entries(H.chars).filter(([, c]) => c.licensed).length;
  if (lic) E.ledgerAdd(E.real(40000) * lic, 'royalties');
  H.momentum *= .995; H.fatigue *= .985;
  // devolução histórica dos direitos (Disney compra a Fox em 2019)
  Object.entries(H.chars).forEach(([n, c]) => { const lo = E.LICENSED_OUT.find(l => l[0] === n); if (c.licensed && lo && E.year() > lo[3]) { c.licensed = null; E.addNews(`Os direitos de ${n} voltam para ${G.company.name}.`, 'deal', { tone: 'good' }); } });
};
E.heroBuyBack = n => { const c = G.heroes.chars[n]; if (!c || !c.licensed) return false; const h = E.heroByName(n); const price = E.real(30e6) * Math.pow(E.heroFame(h) / 60, 3); if (G.cash < price) return false; E.ledgerAdd(-price, 'direitos', `Recompra dos direitos de ${n} (${c.licensed})`); E.addNews(`${G.company.name} recompra os direitos de ${n} da ${c.licensed}.`, 'deal', { tone: 'good' }); c.licensed = null; return price; };
E.heroBuyBackPrice = n => { const h = E.heroByName(n); return E.real(30e6) * Math.pow(E.heroFame(h) / 60, 3); };
E.heroFilmDone = p => {
  const H = G.heroes; if (!H || !p.heroes || !p.heroes.length) return;
  const good = (p.roi || 1) > 1.3;
  p.heroes.forEach(n => { const c = H.chars[n]; if (c) { c.appearances++; c.fameB += good ? 4 : -2; } });
  H.momentum = U.clamp(H.momentum + (good ? 10 : -8) + (p.heroes.length >= 4 ? 8 : 0), 0, 100);
  H.fatigue += 6;
  H.films.push(p.id);
};

// ---------- finanças ----------
E.interestRate = (y = E.year()) => U.interp([[1950, .05], [1970, .08], [1980, .16], [1985, .12], [1995, .09], [2000, .08], [2009, .045], [2015, .04], [2020, .035], [2023, .08], [2026, .065]], y) + ({ BR: .07, MX: .04, KR: .01, PT: .015, IT: .01 }[G.country] || 0) + (G.mode === 'author' ? .04 : 0);
E.revenueLastYear = () => { const Y = G.years[E.year() - 1]; return Y ? Y.rev : U.sum(G.history.weekly.slice(-52), w => w.rev); };
E.libraryValue = () => U.sum(G.projects.filter(p => p.phase === 'done' && p.owner === 'own'), p => (p.q ? (p.q.entertainment + p.q.artistic) / 140 : .5) * p.cost * .25);
E.valuation = () => Math.max(0, G.cash - E.debtTotal()) + E.libraryValue() + Math.max(0, E.revenueLastYear()) * (1.2 + G.reputation / 60) + (G.tv ? E.tvLaunchCost() * (G.tv.brand / 30) : 0) + (G.stream ? E.streamSubs() * E.real(60) : 0);
E.debtTotal = () => U.sum(G.loans, l => l.balance);
E.loanLimit = () => Math.max(E.real(G.mode === 'author' ? 20000 : 2e6), E.valuation() * .35 + E.revenueLastYear() * .3) - E.debtTotal();
E.takeLoan = (amount, years = 5) => {
  amount = Math.min(amount, E.loanLimit()); if (amount <= 0) return false;
  const r = E.interestRate(); const n = years * 52; const rw = r / 52;
  const pay = amount * rw / (1 - Math.pow(1 + rw, -n));
  G.loans.push({ id: U.uid('l'), amount, balance: amount, rate: r, weekly: pay, left: n, t: G.t, bank: U.pick(E.BANKS[G.country] || E.BANKS.US) });
  E._ledger(amount, 'empréstimos', `Empréstimo de ${E.money(amount)} a ${(r * 100).toFixed(1)}% a.a.`);
  return true;
};
E.BANKS = { BR: ['Banco do Brasil', 'Itaú', 'Bradesco', 'BNDES', 'Caixa', 'Santander Brasil'], US: ['JPMorgan Chase', 'Bank of America', 'Citibank', 'Wells Fargo', 'Goldman Sachs'], UK: ['Barclays', 'HSBC', 'Lloyds', 'NatWest'], MX: ['BBVA México', 'Banorte', 'Banamex'], FR: ['BNP Paribas', 'Société Générale', 'Crédit Agricole'], KR: ['KB Kookmin', 'Shinhan', 'Woori', 'Hana'], IT: ['Intesa Sanpaolo', 'UniCredit', 'Mediobanca'], PT: ['Caixa Geral de Depósitos', 'Millennium BCP', 'Novo Banco'] };
E.payLoanEarly = id => { const l = G.loans.find(x => x.id === id); if (!l || G.cash < l.balance) return false; E._ledger(-l.balance, 'empréstimos', 'Quitação antecipada de empréstimo'); G.loans = G.loans.filter(x => x !== l); return true; };
E.sellEquity = frac => {
  if (G.equity.investors + frac > .49) return false;
  const v = E.valuation() * frac * .9; if (v <= 0) return false;
  G.equity.investors += frac;
  E._ledger(v, 'investidores', `Venda de ${Math.round(frac * 100)}% para investidores`);
  E.addNews(`${G.company.name} recebe aporte de ${E.money(v)} de ${U.pick(['Blackstone', 'KKR', 'Apollo', 'BTG Pactual', 'SoftBank', 'Tencent', 'Fundo soberano', 'XP Investimentos', 'Comcast Ventures'])}.`, 'company', { tone: 'good' });
  return v;
};
E.canIPO = () => !G.equity.public && G.reputation >= 55 && E.valuation() > E.real(250e6) && G.mode !== 'author';
E.doIPO = () => {
  if (!E.canIPO()) return false;
  const v = E.valuation(); const raise = v * .2;
  G.equity.public = true; G.equity.ipoT = G.t; G.equity.investors += .2; G.equity.sharePrice = v / G.equity.shares;
  const ex = { BR: 'B3 (Bovespa)', US: 'Nasdaq', UK: 'Bolsa de Londres', MX: 'BMV', FR: 'Euronext Paris', KR: 'KOSPI', IT: 'Borsa Italiana', PT: 'Euronext Lisboa' }[G.country];
  E._ledger(raise, 'IPO', `Abertura de capital na ${ex}`);
  E.addNews(`${G.company.name} estreia na ${ex} e levanta ${E.money(raise)}.`, 'company', { tone: 'good', outlet: 'Valor Econômico' });
  return raise;
};
E.OFFICE_COST = c => E.real(1.2e6) * ((E.PRICE_INDEX || {})[c] || 1);
E.openOffice = c => { if (G.offices[c]) return false; const cost = E.OFFICE_COST(c) * 2; if (G.cash < cost) return false; E.ledgerAdd(-cost, 'escritórios', `Escritório em ${D.TERRITORIES.find(t => t.id === c).name}`); G.offices[c] = { t: G.t }; G.repAbroad = U.clamp(G.repAbroad + 3, 0, 100); return true; };
E.chainDealCost = () => E.real(1.5e6) * (D.COUNTRIES[G.country].cpp / 8500);
E.signChain = name => { if (G.chainDeals.includes(name)) return false; const c = E.chainDealCost(); if (G.cash < c) return false; E.ledgerAdd(-c, 'distribuição', `Acordo de programação com ${name}`); G.chainDeals.push(name); return true; };
E.outputDealOffer = () => { const list = (D.DISTRIBUTORS.ROW).filter(d => E.year() >= d[1]); if (!list.length || G.reputation < 35) return null; const d = list[U.hashStr(G.company.name + E.year()) % list.length]; return { name: d[0], adv: E.real(5e6) * (1 + G.reputation / 50) }; };
E.signOutputDeal = () => { const o = E.outputDealOffer(); if (!o) return false; G.outputDeal = { name: o.name, until: G.t + 52 * 3 }; E._ledger(o.adv, 'distribuição internacional', `Adiantamento do acordo com ${o.name}`); return true; };
E.overhead = () => {
  const active = G.projects.filter(p => ['dev', 'pre', 'shoot', 'post', 'ready', 'release', 'running'].includes(p.phase)).length;
  const base = { studio: 90000, producer: 30000, streaming: 120000, tv: 0, author: 300, heroes: 110000 }[G.mode] || 60000;
  return E.real(base) * (D.COUNTRIES[G.country].cur === 'USD' ? 1 : .6) * (1 + active * .06) + U.sum(Object.keys(G.offices), c => E.OFFICE_COST(c) / 52);
};
E.tickFinance = () => {
  E.ledgerAdd(-E.overhead(), G.mode === 'author' ? 'custo de vida' : 'estrutura e salários');
  G.loans.forEach(l => {
    const interest = l.balance * l.rate / 52; const principal = Math.min(l.balance, l.weekly - interest);
    l.balance -= principal; l.left--;
    E._ledger(-(interest + principal), 'empréstimos');
  });
  G.loans = G.loans.filter(l => l.balance > 1 && l.left > 0);
  (G.pendingRebates || []).filter(r => r.t <= G.t).forEach(r => E.ledgerAdd(r.amount, 'incentivos fiscais', `Incentivo fiscal de "${r.title}"`, r.pid));
  G.pendingRebates = (G.pendingRebates || []).filter(r => r.t > G.t);
  if (G.equity.public) { const v = E.valuation(); G.equity.sharePrice = G.equity.sharePrice * .8 + (v / G.equity.shares) * .2 * U.rr(.97, 1.03); }
  // caixa negativo: alerta e falência
  if (G.cash < 0) {
    G.negWeeks = (G.negWeeks || 0) + 1;
    if (G.negWeeks === 1 || G.negWeeks % 8 === 0) E.addDecision({ key: 'neg' + G.negWeeks, title: 'Caixa negativo!', text: `Sua empresa está devendo ${E.money(-G.cash)}. Pegue um empréstimo, venda participação ou corte custos. Após 26 semanas no vermelho, os credores pedem falência.`, options: [{ label: 'Pedir empréstimo emergencial', fx: 'emergencyLoan' }, { label: 'Vou resolver' }], def: 1, expires: G.t + 4 });
    if (G.negWeeks >= 26 && !G.flags.bankrupt) { G.flags.bankrupt = G.t; E.addNews(`${G.company.name} pede recuperação judicial.`, 'company', { tone: 'bad' }); }
  } else G.negWeeks = 0;
};
E.FX.emergencyLoan = () => { const amt = Math.max(-G.cash * 1.3, E.real(500000)); if (!E.takeLoan(amt, 3)) { G.loans.push({ id: U.uid('l'), amount: amt, balance: amt, rate: E.interestRate() + .08, weekly: amt / 150 * 1.2, left: 156, t: G.t, bank: 'Credor emergencial' }); E._ledger(amt, 'empréstimos', 'Empréstimo emergencial'); } };
E.yearEnd = (y) => {
  const Y = G.years[y]; if (!Y) return;
  Y.profit = Y.rev - Y.cost;
  const rate = D.COUNTRIES[G.country].corpTax;
  if (Y.profit > 0) { Y.tax = Y.profit * rate; E._ledger(-Y.tax, 'impostos', `Imposto de renda de ${y} (${Math.round(rate * 100)}%)`); }
  if (Y.profit > 0 && G.equity.investors > 0) { const div = Y.profit * .25 * G.equity.investors; E._ledger(-div, 'dividendos', `Dividendos aos investidores (${y})`); }
  E.addNews(`Balanço de ${y}: receita de ${E.money(Y.rev)}, lucro ${Y.profit >= 0 ? 'de ' + E.money(Y.profit) : 'negativo (' + E.money(Y.profit) + ')'}.`, 'company', { tone: Y.profit >= 0 ? 'good' : 'bad', outlet: 'Valor Econômico' });
};

// ---------- mundo ----------
E.worldEvents = () => {
  const y = E.year(), w = E.week();
  D.WORLD.filter(e => e[0] === y && e[1] === w).forEach(([, , text, fx]) => {
    E.addNews(text, 'world', { outlet: U.pick(D.OUTLETS[G.country] || D.OUTLETS.trade) });
    if (fx.cinemaShock) G.flags.cinemaShock = { f: fx.cinemaShock, until: G.t + (fx.weeks || 6) };
    if (fx.prodHalt) G.flags.prodHalt = G.t + fx.prodHalt;
    if (fx.strike && (G.country === 'US' || G.repAbroad > 50)) G.flags.prodHalt = G.t + (fx.weeks || 10);
    if (fx.adShock && G.tv) G.flags.adShock = { f: fx.adShock, until: G.t + 26 };
    if (fx.censorship && fx.censorship === G.country) G.flags.censorship = true;
    if (fx.brFilmCrash && G.country === 'BR') G.flags.cinemaShock = { f: .7, until: G.t + 80 };
  });
  if (G.country === 'BR' && y >= 1985) G.flags.censorship = false;
  // mortes reais de personalidades
  if (w % 2 === 0) E.PDB.real.forEach(p => { if (p.dy === y && (U.hashStr(p.id) % 25) * 2 === w - (w % 2 ? 1 : 0)) E.addNews(`Morre ${p.name}, aos ${y - p.by} anos.`, 'world', { outlet: U.pick(D.OUTLETS[G.country] || D.OUTLETS.trade) }); });
  // estreias reais de concorrentes que dominam o fim de semana
  if (G.weeklyMarket && G.weeklyMarket.runs) {
    const big = G.weeklyMarket.runs.filter(r => r.startW === w && r.real && r.total > E.boxMarket(G.country, y) * .015);
    big.slice(0, 1).forEach(r => E.addNews(`Concorrência: "${r.title}" (${r.studio}) estreia forte nos cinemas.`, 'world', { outlet: U.pick(D.OUTLETS.trade) }));
  }
};
E.sequelDraft = pid => {
  const par = G.projects.find(p => p.id === pid); if (!par) return null;
  const d = E.newDraft(par.format);
  ['genre', 'tier', 'budget', 'tech', 'location', 'fx', 'music', 'runtime', 'eps', 'director', 'writer', 'producer', 'composer', 'host', 'heroes', 'universe'].forEach(k => { if (par[k] !== undefined) d[k] = JSON.parse(JSON.stringify(par[k])); });
  d.crew = JSON.parse(JSON.stringify(par.crew || d.crew));
  d.chars = (par.chars || []).map(c => ({ name: c.name, actor: c.actor, level: c.level, g: c.g }));
  // quem estiver ocupado ou morto sai
  d.chars.forEach(c => { if (c.actor && !E.isAvailable(E.person(c.actor))) c.actor = null; });
  ['director', 'writer', 'producer', 'composer', 'host'].forEach(k => { if (d[k] && !E.isAvailable(E.person(d[k]))) d[k] = null; });
  d.origin = { type: 'sequel', parentId: par.id };
  d.season = (par.season || 1) + (D.F[par.format].kind === 'film' ? 0 : 1);
  d.title = D.F[par.format].kind === 'film' ? par.title.replace(/\s\d+$/, '') + ' ' + ((par.seq || 1) + 1) : par.title;
  d.seq = (par.seq || 1) + 1; d.franchise = par.franchise || par.id;
  d.synopsis = par.synopsis || '';
  return d;
};

// ---------- relógio semanal ----------
E.tick = () => {
  const prevY = E.year();
  G.t++;
  const y = E.year();
  if (y !== prevY) E.yearEnd(prevY);
  E.weeklyMarketRefresh();
  E.worldEvents();
  // decisões expiradas: aplica a opção padrão
  G.inbox.filter(d => d.expires <= G.t).map(d => d.id).forEach(id => { const d = G.inbox.find(x => x.id === id); E.resolveDecision(id, d.def || 0); });
  G.projects.forEach(p => {
    if (['dev', 'pre', 'shoot', 'post'].includes(p.phase)) E.tickProduction(p);
    else if (p.phase === 'release' && p.release && p.release.t <= G.t) E.startRun(p);
    else if (p.phase === 'running') {
      if (p.outlet === 'cinema' && p.bo) { E.tickBoxOffice(p); if (p.phase === 'done' && p.heroes && p.heroes.length) E.heroFilmDone(p); if (p.phase === 'done' && G.stream && p.owner === 'own') p.toStreamT = G.t + 12; }
      else if (p.extTV || p.extStream) E.tickExternal(p);
    }
    if (p.anc) E.tickAncillary(p);
    if (p.toStreamT && p.toStreamT <= G.t && G.stream) { E.addLibrary(p); p.toStreamT = 0; }
  });
  // limita o histórico de projetos muito antigos (desempenho)
  if (G.projects.length > 400) G.projects = G.projects.filter((p, i) => i < 400 || p.phase !== 'done' && p.phase !== 'cancelled');
  if (G.tv) E.tickTV();
  E.tickPayTV();
  if (G.stream) E.tickStreaming();
  if (G.heroes) E.tickHeroes();
  E.tickPitches();
  E.runFestivals();
  E.runCeremonies();
  E.tickFinance();
  if (G.flags.adShock && G.flags.adShock.until < G.t) G.flags.adShock = null;
  // histórico semanal
  const Y = G.years[y] || { rev: 0, cost: 0 };
  const last = G.history.weekly[G.history.weekly.length - 1];
  const rev = Y.rev - (last && last.y === y ? last.cumRev : 0), cost = Y.cost - (last && last.y === y ? last.cumCost : 0);
  G.history.weekly.push({ t: G.t, y, cash: G.cash, rev, cost, cumRev: Y.rev, cumCost: Y.cost, rep: G.reputation });
  if (G.history.weekly.length > 1560) G.history.weekly.splice(0, G.history.weekly.length - 1560);
  // contratos que vencem
  if (G.author && G.author.contract && G.author.contract.until <= G.t) { E.addNews(`Seu contrato com ${G.author.contract.ch} terminou.`, 'company', {}); G.author.contract = null; }
  if (G.outputDeal && G.outputDeal.until <= G.t) G.outputDeal = null;
};
// hook: produções encomendadas pagam a 1ª parcela da taxa
(function () { const orig = E.startProduction; E.startProduction = d => { const p = orig(d); if (d.pitch) { p.owner = 'buyer'; p.pitch = d.pitch; p.buyerName = d.pitch.buyer; E.onProjectStart(p); } if (G.mode === 'producer' && !d.pitch) p.owner = 'own'; return p; }; })();
