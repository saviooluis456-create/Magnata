/* Magnata — premiações e festivais (elegibilidade, indicações, vencedores, campanhas) */
'use strict';

E.submitFestival = (p, festId) => {
  const f = D.FESTIVALS.find(x => x.id === festId); if (!f) return false;
  p.festSub = { id: festId, t: G.t };
  E.ledgerAdd(-E.real(25000), 'festivais', `Inscrição de "${p.title}" em ${f.name}`, p.id);
  return true;
};
E.festivalsOpen = (p) => {
  const y = E.year();
  return D.FESTIVALS.filter(f => y >= f.from && (!f.home || f.home === G.country) && (!f.anim || p.genre === 'animacao') && (!f.indie || p.cost < E.real(25e6)));
};
E.nextFestivalT = f => { const w = E.week(); return w < f.week ? E.tOf(E.year(), f.week) : E.tOf(E.year() + 1, f.week); };

E.runFestivals = () => {
  const w = E.week(), y = E.year();
  D.FESTIVALS.filter(f => f.week === w && y >= f.from).forEach(f => {
    const subs = G.projects.filter(p => p.festSub && p.festSub.id === f.id && !p.festSub.done && p.q);
    subs.forEach(p => {
      p.festSub.done = true;
      const thr = 52 + f.prestige * 2.6;
      const sel = U.chance(U.sigmoid((p.q.artistic + (p.qMod || 0) * .5 - thr) / 5));
      if (!sel) { E.addNews(`"${p.title}" não é selecionado para ${f.name}.`, 'awards', { pid: p.id, tone: 'bad' }); return; }
      p.festivalBoost = (p.festivalBoost || 0) + 3; p.hype = (p.hype || 0) + 6 + f.prestige;
      G.repAbroad = U.clamp(G.repAbroad + f.prestige * .4, 0, 100);
      const score = p.q.artistic + U.normal(0, 6);
      const winThr = 74 + f.prestige * 1.6;
      if (score > winThr) {
        p.festivalBoost += 6; p.festivalWin = f.name; p.hype += 10 + f.prestige * 2;
        E.repAdd(f.prestige * .7); G.repAbroad = U.clamp(G.repAbroad + f.prestige, 0, 100);
        const rec = { t: G.t, year: y, award: f.name, cat: f.prize, pid: p.id, title: p.title, won: true, festival: true };
        G.awards.unshift(rec); p.awards.push(rec);
        E.addNews(`🏆 "${p.title}" vence o ${f.prize} em ${f.name}!`, 'awards', { pid: p.id, tone: 'good', outlet: U.pick(D.OUTLETS.trade) });
      } else E.addNews(`"${p.title}" é exibido na competição de ${f.name} e é bem recebido.`, 'awards', { pid: p.id, tone: 'good' });
    });
  });
};

// ---------- cerimônias ----------
const isFilm = p => D.F[p.format].kind === 'film';
const releaseT = p => p.bo ? p.bo.startT : (p.airStart || null);
E.eligibleFor = (aw, p) => {
  const y = E.year(); const tv = !isFilm(p);
  const k = aw.kind;
  if (k === 'film' && tv) return false;
  if ((k === 'tv' || k === 'intltv' || k === 'tvbr') && !tv) return false;
  if (k === 'tvbr' && G.country !== 'BR') return false;
  const e = aw.elig;
  const usDist = G.country === 'US' || (p.intlDeals && p.intlDeals.US) || (G.stream && G.stream.markets.US && p.outlet === 'streaming') || p.extStream;
  if (e === 'us') return usDist || (aw.intl && isFilm(p));
  if (e === 'ukus') return usDist || G.country === 'UK';
  if (e === 'ibero') return ['BR', 'MX', 'PT'].includes(G.country);
  if (e === 'anim') return p.genre === 'animacao';
  if (e === 'indie') return p.cost < E.real(25e6, y);
  if (e === 'ustv') return G.country === 'US' || (G.stream && G.stream.markets.US && p.outlet === 'streaming') || !!p.extStream;
  if (e === 'nonus') return G.country !== 'US';
  if (e.startsWith('country:')) return G.country === e.slice(8);
  return true;
};
E.catsFor = (aw, p) => {
  if (isFilm(p)) {
    let cats = D.FILM_CATS.map(c => c[0]);
    if (p.genre !== 'animacao') cats = cats.filter(c => c !== 'animated'); else cats = cats.filter(c => !['actor', 'actress', 'supactor', 'supactress', 'cinematography'].includes(c));
    if (p.genre !== 'documentario') cats = cats.filter(c => c !== 'documentary'); else cats = ['documentary', 'director', 'editing'];
    if (aw.elig === 'us' && G.country !== 'US' && !(p.intlDeals && p.intlDeals.US)) cats = ['international'];
    else cats = cats.filter(c => c !== 'international' || G.country !== 'US');
    if (aw.id === 'annie') cats = ['animated'];
    if (aw.acting) cats = cats.filter(c => ['actor', 'actress', 'supactor', 'supactress'].includes(c));
    return cats;
  }
  let cats = [];
  if (p.format === 'novela') cats = ['telenovela', 'novelactor', 'novelactress'];
  else if (p.format === 'reality') cats = ['reality'];
  else if (['auditorio', 'talk', 'humor'].includes(p.format)) cats = ['variety'];
  else if (p.format === 'minisserie') cats = ['limited', 'tvactor', 'tvactress', 'tvdirector', 'tvwriting'];
  else if (['serie', 'animada', 'docserie'].includes(p.format)) cats = [['comedia', 'romcom', 'animacao', 'familia'].includes(p.genre) ? 'comedy' : 'drama', 'tvactor', 'tvactress', 'tvdirector', 'tvwriting'];
  if (aw.acting) cats = cats.filter(c => /actor|actress/.test(c));
  return cats;
};
const catName = id => (D.FILM_CATS.find(c => c[0] === id) || D.TV_CATS.find(c => c[0] === id) || [id, id])[1];
E.catName = catName;
const leadOf = (p, g, level) => {
  const cands = p.chars.filter(c => c.actor && (c.level || 'coadjuvante') === level).map(c => E.person(c.actor)).filter(a => a && a.g === g);
  if (!cands.length) return null;
  return cands.sort((a, b) => E.talentNow(b) - E.talentNow(a))[0];
};
E.catScore = (cat, p) => {
  const q = p.q; const crit = p.critic || q.artistic; const camp = Math.min(10, (p.campaign || 0));
  let s = null, person = null;
  const act = (g, lvl) => { const a = leadOf(p, g, lvl); if (!a) return null; person = a; return E.talentNow(a) * .55 + q.acting * .25 + crit * .2; };
  switch (cat) {
    case 'picture': case 'drama': case 'comedy': case 'limited': case 'telenovela': case 'international': case 'animated': case 'documentary': s = crit * .75 + (p.audience || q.entertainment) * .15 + q.artistic * .1; break;
    case 'director': case 'tvdirector': s = q.direction * .5 + crit * .45; person = E.person(p.director); break;
    case 'actor': case 'tvactor': case 'novelactor': s = act('m', 'protagonista'); break;
    case 'actress': case 'tvactress': case 'novelactress': s = act('f', 'protagonista'); break;
    case 'supactor': s = act('m', 'coadjuvante'); break;
    case 'supactress': s = act('f', 'coadjuvante'); break;
    case 'screenplay': case 'tvwriting': s = q.script * .55 + crit * .4; person = E.person(p.writer); break;
    case 'cinematography': case 'editing': case 'production': case 'costume': s = q.tech * .6 + crit * .3 + (['historico', 'fantasia', 'guerra', 'musical'].includes(p.genre) && ['production', 'costume'].includes(cat) ? 8 : 0); break;
    case 'vfx': s = (p.fx === 'cgi' || p.fx === 'misto') && D.G[p.genre].cost >= 1.2 ? q.tech * .8 + 10 : null; break;
    case 'score': s = q.music * .7 + crit * .25; person = E.person(p.composer); break;
    case 'reality': case 'variety': s = (p.audience || q.entertainment) * .6 + q.artistic * .35; break;
  }
  if (s == null) return null;
  return { s: s + camp + U.normal(0, 4), person };
};
E.runCeremonies = () => {
  const w = E.week(), y = E.year();
  D.AWARDS.filter(a => a.week === w && y >= a.from + (a.from === 1950 ? 1 : 0)).forEach(aw => {
    const winStart = G.t - 52, winEnd = G.t - 4;
    const elig = G.projects.filter(p => p.q && releaseT(p) != null && releaseT(p) >= winStart && releaseT(p) <= winEnd && p.owner !== 'buyer-ext' && E.eligibleFor(aw, p));
    const thrNom = 70 + aw.prestige * 1.6; const thrWin = 78 + aw.prestige * 1.5;
    let anyNom = false; const lines = [];
    elig.forEach(p => {
      E.catsFor(aw, p).forEach(cat => {
        const r = E.catScore(cat, p); if (!r) return;
        if (r.s < thrNom + U.normal(0, 3)) return;
        anyNom = true;
        const rivalsBest = Math.max(...[0, 1, 2, 3].map(() => thrWin + U.normal(0, 5)));
        const won = r.s > rivalsBest;
        const rec = { t: G.t, year: y, award: aw.name, awardId: aw.id, cat: catName(cat), catId: cat, pid: p.id, title: p.title, person: r.person ? r.person.name : null, personId: r.person ? r.person.id : null, won };
        G.awards.unshift(rec); p.noms.push(rec); if (won) p.awards.push(rec);
        if (G.awards.length > 600) G.awards.length = 600;
        if (won) {
          E.repAdd(aw.prestige * .35);
          if (aw.id === 'oscar') { G.stats.oscars++; p.awardBuzz = G.t + 6; if (r.person) { const o = E.po(r.person.id); o.fameB = (o.fameB || 0) + 8; o.oscars = (o.oscars || 0) + 1; } }
          else if (r.person) { const o = E.po(r.person.id); o.fameB = (o.fameB || 0) + aw.prestige * .5; }
        }
        lines.push(rec);
      });
    });
    const outlet = U.pick(D.OUTLETS.trade);
    const wins = lines.filter(l => l.won);
    if (anyNom) {
      E.addNews(`${aw.name} ${y}: sua empresa recebeu ${lines.length} indicação(ões) e ${wins.length} prêmio(s).${wins.length ? ' Vitórias: ' + wins.slice(0, 4).map(l => l.cat + (l.person ? ` (${l.person})` : ` ("${l.title}")`)).join('; ') + '.' : ''}`, 'awards', { tone: wins.length ? 'good' : 'info', outlet });
    }
    if (aw.id === 'oscar') {
      const fy = y - 1; const real = D.OSCAR_WINNERS[fy];
      const mine = wins.find(l => l.catId === 'picture');
      if (mine) E.addNews(`🏆 "${mine.title}" vence o Oscar de Melhor Filme!`, 'awards', { tone: 'good', pid: mine.pid, outlet });
      else if (real) E.addNews(`Oscar ${y}: "${real}" é eleito o Melhor Filme.`, 'world', { outlet });
    }
  });
};
E.awardsCalendar = () => {
  const y = E.year(), w = E.week();
  const list = D.AWARDS.filter(a => y >= a.from).map(a => ({ name: a.name, week: a.week, kind: 'award', prestige: a.prestige, t: a.week >= w ? E.tOf(y, a.week) : E.tOf(y + 1, a.week) }))
    .concat(D.FESTIVALS.filter(f => y >= f.from && (!f.home || f.home === G.country)).map(f => ({ name: f.name, week: f.week, kind: 'festival', prestige: f.prestige, t: f.week >= w ? E.tOf(y, f.week) : E.tOf(y + 1, f.week) })));
  return list.sort((a, b) => a.t - b.t);
};
E.campaignCost = p => E.real(isFilm(p) ? 3e6 : 1e6) * (G.country === 'US' ? 1 : .5);
E.runCampaign = (p) => { const c = E.campaignCost(p); if (G.cash < c) return false; E.ledgerAdd(-c, 'campanha de prêmios', `Campanha de prêmios de "${p.title}"`, p.id); p.campaign = (p.campaign || 0) + 5; return true; };
