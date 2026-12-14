/* Magnata — emissora de TV: grade 24h, programas, audiência (Ibope), publicidade, esportes, enlatados, canais pagos */
'use strict';

// programas reais das emissoras concorrentes: país|canal|título|de|até|tipo|dias|hora|força
D.RIVAL_SHOWS_RAW = `BR|TV Globo|Jornal Nacional|1969|2099|telejornal|wd6|20|1.25
BR|TV Globo|Fantástico|1973|2099|auditorio|su|20|1.2
BR|TV Globo|Domingão do Faustão|1989|2021|auditorio|su|17|1.15
BR|TV Globo|Domingão com Huck|2021|2099|auditorio|su|17|1.05
BR|TV Globo|Os Trapalhões|1977|1995|humor|su|19|1.15
BR|TV Globo|Chico Anysio Show|1982|1990|humor|wd|22|1.05
BR|TV Globo|Sessão da Tarde|1974|2099|filme|wd|15|1.0
BR|TV Globo|Vale a Pena Ver de Novo|1980|2099|reprise|wd|16|1.0
BR|TV Globo|Tela Quente|1988|2099|filme|wd|22|1.05
BR|TV Globo|Xou da Xuxa|1986|1992|infantil|wd|9|1.25
BR|TV Globo|TV Globinho|2000|2015|infantil|wd|9|.95
BR|TV Globo|Mais Você|1999|2099|talk|wd|8|.95
BR|TV Globo|Encontro|2012|2099|talk|wd|10|.95
BR|TV Globo|Jornal Hoje|1971|2099|telejornal|wd6|13|1.0
BR|TV Globo|Bom Dia Brasil|1983|2099|telejornal|wd|7|1.0
BR|TV Globo|Big Brother Brasil|2002|2099|reality|all|22|1.2
BR|TV Globo|Programa do Jô|2000|2016|talk|wd|23|1.05
BR|TV Globo|Zorra Total|1999|2015|humor|sa|22|1.0
BR|TV Globo|A Grande Família|2001|2014|humor|wd|22|1.1
BR|TV Globo|Caldeirão do Huck|2000|2021|auditorio|sa|16|1.05
BR|TV Globo|Globo Repórter|1973|2099|telejornal|wd|22|1.0
BR|TV Globo|Esporte Espetacular|1973|2099|esporte|su|9|.95
BR|TV Globo|Linha Direta|1999|2007|telejornal|wd|22|1.05
BR|SBT|Programa Silvio Santos|1981|2099|auditorio|su|20|1.2
BR|SBT|Domingo Legal|1993|2099|auditorio|su|12|1.1
BR|SBT|Show do Milhão|1999|2003|auditorio|wd|21|1.2
BR|SBT|Chaves|1984|2099|enlatado|wd|18|1.15
BR|SBT|Programa do Ratinho|1998|2099|auditorio|wd|22|1.1
BR|SBT|A Praça É Nossa|1987|2099|humor|wd|22|1.0
BR|SBT|The Noite com Danilo Gentili|2014|2099|talk|wd|0|1.0
BR|SBT|Casa dos Artistas|2001|2004|reality|su|21|1.3
BR|SBT|Bom Dia & Cia|1993|2099|infantil|wd|8|1.05
BR|SBT|SBT Brasil|2005|2099|telejornal|wd6|19|.95
BR|TV Record|Jornal da Record|1972|2099|telejornal|wd6|20|1.0
BR|TV Record|A Fazenda|2009|2099|reality|all|22|1.15
BR|TV Record|Domingo Espetacular|2004|2099|telejornal|su|20|1.0
BR|TV Record|Hoje em Dia|2005|2099|talk|wd|9|.9
BR|TV Record|Cidade Alerta|1995|2099|telejornal|wd|17|1.05
BR|TV Record|Hebe|1953|1966|talk|su|21|1.2
BR|TV Record|Família Trapo|1967|1971|humor|sa|21|1.2
BR|TV Tupi|Repórter Esso|1953|1970|telejornal|wd6|20|1.3
BR|TV Tupi|O Céu É o Limite|1955|1970|auditorio|su|21|1.2
BR|TV Tupi|Clube dos Artistas|1952|1980|auditorio|sa|21|1.0
BR|TV Tupi|Sítio do Picapau Amarelo|1952|1963|infantil|wd|17|1.1
BR|Band|Clube do Bolinha|1974|1994|auditorio|sa|15|1.0
BR|Band|Jornal da Band|1967|2099|telejornal|wd6|19|.95
BR|Band|CQC|2008|2015|humor|wd|22|1.1
BR|Band|MasterChef Brasil|2014|2099|reality|wd|22|1.15
BR|Rede Manchete|Pantanal (reprise)|1991|1998|reprise|wd|21|.95
BR|Rede Manchete|Os Cavaleiros do Zodíaco|1994|1998|enlatado|wd|18|1.2
BR|TV Excelsior|Moacyr Franco Show|1960|1970|auditorio|sa|21|1.1
US|NBC|The Tonight Show|1954|2099|talk|wd|23|1.15
US|NBC|Saturday Night Live|1975|2099|humor|sa|23|1.2
US|NBC|Today|1952|2099|talk|wd|7|1.15
US|NBC|Seinfeld|1989|1998|humor|wd|21|1.3
US|NBC|Friends|1994|2004|humor|wd|20|1.3
US|NBC|ER|1994|2009|serie|wd|22|1.25
US|NBC|NBC Nightly News|1970|2099|telejornal|wd|18|1.05
US|NBC|Sunday Night Football|2006|2099|esporte|su|20|1.35
US|CBS|I Love Lucy|1951|1957|humor|wd|21|1.35
US|CBS|60 Minutes|1968|2099|telejornal|su|19|1.15
US|CBS|CBS Evening News|1963|2099|telejornal|wd|18|1.1
US|CBS|The Ed Sullivan Show|1950|1971|auditorio|su|20|1.3
US|CBS|M*A*S*H|1972|1983|humor|wd|21|1.25
US|CBS|Dallas|1978|1991|serie|wd|22|1.3
US|CBS|Survivor|2000|2099|reality|wd|20|1.15
US|CBS|CSI|2000|2015|serie|wd|21|1.2
US|CBS|The Big Bang Theory|2007|2019|humor|wd|20|1.25
US|CBS|Late Show|1993|2025|talk|wd|23|1.05
US|ABC|Good Morning America|1975|2099|talk|wd|7|1.15
US|ABC|Monday Night Football|1970|2005|esporte|wd|21|1.3
US|ABC|Lost|2004|2010|serie|wd|21|1.25
US|ABC|Grey's Anatomy|2005|2099|serie|wd|21|1.15
US|ABC|Who Wants to Be a Millionaire|1999|2002|auditorio|wd|20|1.3
US|ABC|Dancing with the Stars|2005|2099|reality|wd|20|1.1
US|ABC|Jimmy Kimmel Live!|2003|2099|talk|wd|23|1.0
US|FOX|The Simpsons|1989|2099|humor|su|20|1.15
US|FOX|American Idol|2002|2016|reality|wd|20|1.35
US|FOX|NFL on FOX|1994|2099|esporte|su|16|1.3
US|FOX|24|2001|2010|serie|wd|21|1.15
UK|BBC One|EastEnders|1985|2099|novela|wd|19|1.2
UK|BBC One|Top of the Pops|1964|2006|auditorio|wd|19|1.1
UK|BBC One|Strictly Come Dancing|2004|2099|reality|sa|19|1.25
UK|BBC One|BBC News at Six|1984|2099|telejornal|wd|18|1.05
UK|BBC One|Doctor Who|1963|2099|serie|sa|18|1.15
UK|BBC One|Match of the Day|1964|2099|esporte|sa|22|1.1
UK|ITV|Coronation Street|1960|2099|novela|wd|19|1.25
UK|ITV|Emmerdale|1972|2099|novela|wd|19|1.05
UK|ITV|The X Factor|2004|2018|reality|sa|20|1.3
UK|ITV|Britain's Got Talent|2007|2099|reality|sa|19|1.2
UK|ITV|I'm a Celebrity|2002|2099|reality|wd|21|1.2
UK|ITV|Who Wants to Be a Millionaire?|1998|2099|auditorio|sa|21|1.15
UK|ITV|Downton Abbey|2010|2015|serie|su|21|1.25
UK|Channel 4|Big Brother UK|2000|2010|reality|wd|21|1.15
UK|Channel 4|The Great British Bake Off|2017|2099|reality|wd|20|1.15
MX|Las Estrellas (Televisa)|Noticiero con Jacobo Zabludovsky|1970|1998|telejornal|wd|22|1.2
MX|XEW-TV Canal 2|Siempre en Domingo|1969|1998|auditorio|su|20|1.25
MX|Las Estrellas (Televisa)|Siempre en Domingo|1969|1998|auditorio|su|20|1.25
MX|Canal 5|El Chavo del Ocho|1973|2020|enlatado|wd|18|1.25
MX|Canal 5|Los Simpson|1991|2099|enlatado|wd|19|1.1
MX|Las Estrellas (Televisa)|La Rosa de Guadalupe|2008|2099|serie|wd|20|1.1
MX|Las Estrellas (Televisa)|Hoy|1998|2099|talk|wd|9|1.05
MX|Azteca Uno|La Academia|2002|2099|reality|su|20|1.15
MX|Azteca Uno|Hechos|1994|2099|telejornal|wd|22|1.0
MX|Azteca Uno|Venga la Alegría|1996|2099|talk|wd|9|1.0
FR|RTF / TF1|Le Journal de 20h|1950|2099|telejornal|all|20|1.25
FR|RTF / TF1|Koh-Lanta|2001|2099|reality|wd|21|1.15
FR|RTF / TF1|Star Academy|2001|2099|reality|sa|21|1.2
FR|RTF / TF1|Qui veut gagner des millions ?|2000|2099|auditorio|sa|20|1.1
FR|France 2|Fort Boyard|1990|2099|reality|sa|21|1.1
FR|France 2|Des chiffres et des lettres|1965|2099|auditorio|wd|17|.95
FR|M6|Loft Story|2001|2002|reality|wd|21|1.3
FR|M6|L'amour est dans le pré|2005|2099|reality|wd|21|1.05
KR|KBS2|Gag Concert|1999|2020|humor|su|21|1.2
KR|MBC|Infinite Challenge|2005|2018|reality|sa|18|1.25
KR|SBS|Running Man|2010|2099|reality|su|17|1.15
KR|KBS2|2 Days & 1 Night|2007|2099|reality|su|18|1.15
KR|KBS1|KBS News 9|1973|2099|telejornal|all|21|1.2
KR|KBS1|Daily Drama (일일극)|1975|2099|novela|wd|20|1.2
KR|KBS2|Weekend Drama|1980|2099|serie|sa|19|1.3
IT|Rai 1|Festival di Sanremo|1955|2099|auditorio|sa|21|1.35
IT|Rai 1|TG1|1952|2099|telejornal|all|20|1.25
IT|Rai 1|Carosello|1957|1977|auditorio|wd|20|1.35
IT|Rai 1|Lascia o raddoppia?|1955|1959|auditorio|wd|21|1.4
IT|Rai 1|Il commissario Montalbano|1999|2021|serie|wd|21|1.3
IT|Rai 1|Don Matteo|2000|2099|serie|wd|21|1.2
IT|Canale 5|Striscia la notizia|1988|2099|humor|wd|20|1.15
IT|Canale 5|Grande Fratello|2000|2099|reality|wd|21|1.15
IT|Canale 5|Uomini e donne|1996|2099|talk|wd|14|1.05
IT|Canale 5|C'è posta per te|2000|2099|auditorio|sa|21|1.2
PT|RTP1|Telejornal|1959|2099|telejornal|all|20|1.15
PT|RTP1|Preço Certo|2003|2099|auditorio|wd|19|1.05
PT|RTP1|Festival da Canção|1964|2099|auditorio|sa|21|1.1
PT|SIC|Big Brother Portugal|2000|2099|reality|su|21|1.2
PT|SIC|Jornal da Noite|1992|2099|telejornal|all|20|1.1
PT|SIC|Alta Definição|2009|2099|talk|sa|13|.95
PT|TVI|Jornal Nacional (TVI)|1993|2099|telejornal|all|20|1.1
PT|TVI|Você na TV!|2004|2099|talk|wd|10|1.0
PT|TVI|Secret Story|2010|2099|reality|su|21|1.15`;
D.RIVAL_SHOWS = D.RIVAL_SHOWS_RAW.split('\n').map(l => { const [c, ch, title, from, to, type, days, hour, mult] = l.split('|'); return { c, ch, title, from: +from, to: +to, type, days, hour: +hour, mult: +mult }; });
E.NOVELAS = D.NOVELAS_RAW.trim().split('\n').map((l, i) => { const [title, year, slot, ch, author, chapters, avg] = l.split('|'); return { id: 'nv' + i, title, year: +year, hour: parseInt(slot) || 20, ch, author, chapters: +chapters || 160, avg: +avg || 0 }; });

E.TV_TYPES = {
  novela: { name: 'Novela', icon: '💞' }, telejornal: { name: 'Telejornal', icon: '🗞️' }, auditorio: { name: 'Auditório', icon: '🎤' }, reality: { name: 'Reality', icon: '🏠' },
  talk: { name: 'Talk show', icon: '🛋️' }, humor: { name: 'Humor', icon: '😂' }, infantil: { name: 'Infantil', icon: '🧸' }, serie: { name: 'Série', icon: '📺' },
  filme: { name: 'Filme', icon: '🎬' }, esporte: { name: 'Esporte', icon: '⚽' }, enlatado: { name: 'Enlatado', icon: '📦' }, religioso: { name: 'Horário arrendado', icon: '⛪' }, reprise: { name: 'Reprise', icon: '🔁' }
};
E.DAYS = [['wd', 'Seg–Sex'], ['sa', 'Sábado'], ['su', 'Domingo']];
E.DAY_COUNT = { wd: 5, sa: 1, su: 1 };
E.WEEKDAY_KEYS = ['wd', 'wd', 'wd', 'wd', 'wd', 'sa', 'su'];
E.formatToTvType = f => ({ novela: 'novela', serie: 'serie', minisserie: 'serie', animada: 'serie', docserie: 'serie', filme: 'filme', reality: 'reality', humor: 'humor', telejornal: 'telejornal', auditorio: 'auditorio', talk: 'talk', infantil: 'infantil' })[f] || 'serie';

E.hutEra = y => U.interp([[1950, .85], [1970, 1], [2000, 1], [2015, .95], [2026, .88], [2040, .8]], y);
E.othersShare = (c, y) => U.interp([[1950, 0], [1991, .02], [2000, .08], [2010, .15], [2020, .25], [2026, .3], [2040, .4]], y) * (c === 'US' ? 1.6 : c === 'UK' ? 1.2 : 1);
E.rivalChannels = (c = G.country, y = E.year()) => (D.CHANNELS[c] || []).filter(ch => y >= ch[1] && y <= ch[2]).map(ch => ({ name: ch[0], str: U.interp(ch[3], y), color: ch[4] }));
E.rivalShow = (ch, dk, h, y) => {
  const s = D.RIVAL_SHOWS.find(r => r.c === G.country && r.ch === ch && y >= r.from && y <= r.to && r.hour === h && (r.days === 'all' || r.days === dk || (r.days === 'wd6' && (dk === 'wd' || dk === 'sa'))));
  if (s) return s;
  if ((dk === 'wd' || dk === 'sa') && G.country === 'BR') {
    const nv = E.NOVELAS.filter(n => n.ch === ch && (n.hour === h || (h === 21 && n.hour === 20 && y >= 2011)) && n.year <= y && n.year >= y - 1);
    if (nv.length) { const n = nv[nv.length - 1]; return { title: n.title, type: 'novela', mult: 1.15, author: n.author }; }
  }
  return null;
};
E.tvCPP = (c = G.country, y = E.year()) => E.real(D.COUNTRIES[c].cpp, y) * (y < 1975 ? .7 : 1);
E.insertsPerHour = h => (h >= 19 && h <= 22) ? 14 : (h >= 0 && h < 6) ? 4 : 10;
E.houseCost = () => E.real(2500) * (D.COUNTRIES[G.country].cpp / 8500);

// ---------- fundação ----------
E.launchTV = (name, initial) => {
  const y = E.year();
  if (!E.hasTV(G.country, y)) return false;
  if (!initial) { const cost = E.tvLaunchCost(); if (G.cash < cost) return false; E.ledgerAdd(-cost, 'emissora', `Fundação da ${name}`); }
  G.tv = { name, color: G.company.color, launched: G.t, brand: 22, coverage: .35, discount: .3, progs: {}, grid: { wd: new Array(22).fill(null), sa: new Array(22).fill(null), su: new Array(22).fill(null) }, sports: [], hist: [], week: null, live: { d: 0, h: 14 }, affiliates: [] };
  // programação da casa (barata) para não deixar a grade vazia
  const house = [
    ['Jornal da ' + name.replace(/^(Rede|TV)\s/, ''), 'telejornal', 38], ['Manhã Viva', 'talk', 32], ['Turma do Recreio', 'infantil', 34],
    ['Sessão de Filmes', 'filme', 36], ['Clássicos da Madrugada', 'reprise', 25], ['Shows e Variedades', 'auditorio', 34], ['Corujão', 'filme', 28]
  ];
  const ids = house.map(([title, type, appeal]) => E.tvAddProg({ title, type, src: 'house', appeal, costPerEp: E.houseCost() * (type === 'auditorio' ? 3 : type === 'telejornal' ? 2 : 1), eps: 99999 }));
  const [news, morning, kids, films, late, variety, owl] = ids;
  const fill = (dk) => D.HOURS.forEach((h, i) => {
    let id = late;
    if (h >= 6 && h < 8) id = news; else if (h >= 8 && h < 12) id = dk === 'wd' ? kids : kids;
    else if (h >= 12 && h < 13) id = news; else if (h >= 13 && h < 17) id = dk === 'su' ? variety : morning;
    else if (h >= 17 && h < 19) id = films; else if (h >= 19 && h < 20) id = news; else if (h >= 20 && h < 23) id = dk === 'wd' ? films : variety;
    else if (h === 23) id = owl;
    G.tv.grid[dk][i] = id;
  });
  if (y < 1960) { /* emissoras dos anos 50 não ficavam 24h no ar */ }
  E.DAYS.forEach(([dk]) => fill(dk));
  E.addNews(`Entra no ar a ${name}, nova emissora de ${D.COUNTRIES[G.country].name}.`, 'company', { outlet: U.pick(D.OUTLETS[G.country] || D.OUTLETS.trade) });
  return true;
};
E.tvLaunchCost = () => E.real(35e6) * (D.COUNTRIES[G.country].cpp / 8500) * (G.country === 'US' ? 1.6 : 1);
E.tvAddProg = (o) => {
  const id = o.id || U.uid('tp');
  G.tv.progs[id] = Object.assign({ id, title: 'Programa', type: 'serie', src: 'house', appeal: 40, costPerEp: 0, eps: 1, aired: 0, added: G.t, hist: [], avg: 0, peak: 0 }, o, { id });
  return id;
};
E.tvRemoveProg = id => {
  if (!G.tv.progs[id]) return;
  E.DAYS.forEach(([dk]) => G.tv.grid[dk].forEach((x, i) => { if (x === id) G.tv.grid[dk][i] = null; }));
  delete G.tv.progs[id];
};
E.tvPlace = (dk, hi, id) => { G.tv.grid[dk][hi] = id; };
E.tvFillerId = () => { const f = Object.values(G.tv.progs).find(p => p.src === 'house' && p.type === 'reprise'); return f ? f.id : null; };

// programa a partir de uma produção própria
E.tvFromProject = (p, o = {}) => {
  if (!G.tv) return null;
  const q = p.q || E.computeQuality(p);
  const type = o.reprise ? 'reprise' : E.formatToTvType(p.format);
  let appeal = U.clamp(q.entertainment * .72 + q.starPower * .16 + Math.min(10, (p.hype || 0) / 6) + 6, 8, 98);
  if (o.reprise) appeal *= .62;
  const F = D.F[p.format];
  let costPerEp = 0;
  if (!o.reprise && (F.kind === 'novela' || F.kind === 'show')) costPerEp = Math.max(0, p.cost - p.spent) / Math.max(1, p.eps);
  const eps = F.kind === 'film' ? 1 : p.eps;
  const id = E.tvAddProg({ title: p.title + (o.reprise ? ' (reprise)' : ''), type, src: o.reprise ? 'reprise' : 'own', pid: p.id, appeal, baseAppeal: appeal, costPerEp, eps: o.reprise ? Math.min(eps, 120) : eps });
  if (!o.reprise) { p.phase = 'running'; p.outlet = 'tv'; p.tvProg = id; p.airStart = G.t; p.ratings = []; }
  return id;
};
// enlatados (licenciamento de séries e novelas estrangeiras/antigas)
E.cannedAvailable = () => {
  const y = E.year();
  return D.CANNED.filter(c => y >= c.year + (c.origin === G.country ? 0 : 1) && !(G.tv && Object.values(G.tv.progs).some(p => p.cannedId === c.id)));
};
E.cannedPrice = c => {
  const y = E.year(); const scale = D.COUNTRIES[G.country].cpp / 8500;
  const age = Math.max(0, y - c.year);
  return E.real(900) * scale * Math.pow(c.appeal / 50, 2.2) * c.eps * Math.max(.25, 1 - age * .03);
};
E.cannedAppeal = c => {
  const y = E.year(); const age = Math.max(0, y - c.year);
  let a = c.appeal * Math.max(.55, 1 - age * .012) * (c.origin === G.country ? 1.08 : c.origin === 'US' ? .95 : .9);
  if (G.country === 'BR' && (c.origin === 'MX' || c.type === 'anime')) a *= 1.05;
  return U.clamp(a, 5, 95);
};
E.tvBuyCanned = cid => {
  const c = D.CANNED.find(x => x.id === cid); if (!c) return null;
  const price = E.cannedPrice(c); if (G.cash < price) return null;
  E.ledgerAdd(-price, 'programação', `Licença de "${c.title}"`);
  const type = { sitcom: 'humor', humor: 'humor', serie: 'serie', novela: 'novela', anime: 'enlatado', desenho: 'infantil', reality: 'reality' }[c.type] || 'enlatado';
  return E.tvAddProg({ title: c.title, type, src: 'canned', cannedId: c.id, appeal: E.cannedAppeal(c), costPerEp: 0, eps: c.eps, origin: c.origin });
};
// pacote de filmes reais (cinema na TV)
E.filmPackOptions = () => {
  const y = E.year(); const pool = E.realFilms().filter(f => f.year <= y - (y < 1980 ? 4 : 2) && f.year >= y - 25);
  const sizes = [[10, 'Pacote 10 filmes'], [25, 'Pacote 25 filmes'], [50, 'Pacote 50 filmes']];
  return sizes.map(([n, name]) => {
    const films = U.shuffle(pool.slice()).sort((a, b) => b.ww - a.ww).slice(0, Math.min(pool.length, n * 2));
    const pick = films.slice(0, n);
    const appeal = pick.length ? U.clamp(U.avg(pick, f => 40 + Math.log10(Math.max(1e6, f.ww)) * 6 - (y - f.year) * .6), 20, 90) : 30;
    const price = E.real(60000) * (D.COUNTRIES[G.country].cpp / 8500) * n * Math.pow(appeal / 50, 2);
    return { n, name, appeal, price, sample: pick.slice(0, 5).map(f => f.title) };
  });
};
E.tvBuyFilmPack = n => {
  const o = E.filmPackOptions().find(x => x.n === n); if (!o || G.cash < o.price) return null;
  E.ledgerAdd(-o.price, 'programação', `Pacote de ${n} filmes`);
  return E.tvAddProg({ title: `Cinema ${G.tv.name.split(' ').pop()} (${n} filmes)`, type: 'filme', src: 'filmpack', appeal: o.appeal, eps: n, sample: o.sample });
};
// horário arrendado (receita fixa, audiência baixíssima)
E.tvLeaseOffer = () => E.real(14000) * (D.COUNTRIES[G.country].cpp / 8500);
E.tvAddLease = () => {
  const name = U.pick(['Igreja Universal do Reino de Deus', 'Igreja Internacional da Graça de Deus', 'Canção Nova', 'Igreja Mundial do Poder de Deus', 'Polishop', 'Shop Tour', 'Jequiti']);
  return E.tvAddProg({ title: name + ' (horário arrendado)', type: 'religioso', src: 'lease', appeal: 8, costPerEp: -E.tvLeaseOffer(), eps: 99999 });
};

// ---------- esportes ----------
E.sportActive = (s, y = E.year(), w = E.week()) => {
  if (y < s.from) return false;
  if (s.every && ((y - (s.base || s.from)) % s.every !== 0 || (s.skip && s.skip.includes(y)))) return false;
  return w >= s.weeks[0] && w <= s.weeks[1];
};
E.sportsAvailable = () => { const y = E.year(); return D.SPORTS.filter(s => (s.c === G.country || s.c === '*') && y >= s.from && (!s.every || (y + 1 - (s.base || s.from)) % s.every === 0 || (y - (s.base || s.from)) % s.every === 0)); };
E.sportPrice = s => E.real(s.cost * 1e6) * (s.c === '*' ? (D.COUNTRIES[G.country].cpp / 8500) * .6 : 1) * U.clamp(Math.pow(D.COUNTRIES[G.country].cpp / 8500, .2), .5, 2);
E.tvBuySport = id => {
  const s = D.SPORTS.find(x => x.id === id); if (!s) return false;
  const price = E.sportPrice(s); if (G.cash < price) return false;
  const y = E.year();
  const season = s.every ? (E.sportActive(s, y, s.weeks[0]) || E.week() <= s.weeks[1] && (y - (s.base || s.from)) % s.every === 0 ? y : y + (s.every - ((y - (s.base || s.from)) % s.every))) : (E.week() > s.weeks[1] ? y + 1 : y);
  if (G.tv.sports.some(x => x.id === id && x.year === season)) return false;
  E.ledgerAdd(-price, 'esportes', `Direitos: ${s.name} ${season}`);
  G.tv.sports.push({ id, year: season });
  E.addNews(`${G.tv.name} compra os direitos de ${s.name} (${season}).`, 'deal', { outlet: U.pick(D.OUTLETS[G.country] || D.OUTLETS.trade) });
  return true;
};
E.sportInSlot = (dk, h) => {
  const y = E.year(), w = E.week();
  for (const r of G.tv.sports) {
    if (r.year !== y) continue; const s = D.SPORTS.find(x => x.id === r.id);
    if (s && E.sportActive(s, y, w) && s.slots.some(([d, hh]) => d === dk && (hh === h || hh + 1 === h))) return s;
  }
  return null;
};

// ---------- audiência ----------
E.slotFit = (type, h) => (D.SLOT_FIT[type] || D.SLOT_FIT.serie)(h);
E.progAttr = (pr, h, dk) => {
  let a = pr.appeal / 100;
  a *= E.slotFit(pr.type, h);
  // desgaste e momento
  if (pr.src === 'own' && pr.type === 'reality') a *= 1 + .18 * Math.min(1, pr.aired / Math.max(1, pr.eps));
  if (['novela', 'serie', 'reality'].includes(pr.type) && pr.eps - pr.aired <= 7 && pr.eps < 9999) a *= 1.25; // reta final
  if (pr.src === 'house') a *= .9;
  if (pr.type === 'filme' && pr.src === 'filmpack') a *= Math.max(.7, 1 - pr.aired / Math.max(1, pr.eps) * .3);
  if (pr.buzz) a *= 1 + pr.buzz;
  return a;
};
E.tvRate = () => {
  const tv = G.tv; const y = E.year(); const c = G.country;
  const rivals = E.rivalChannels(c, y);
  const others = E.othersShare(c, y); const era = E.hutEra(y);
  const res = { pts: {}, share: {}, rivals: {}, titles: {}, hut: {} };
  E.DAYS.forEach(([dk]) => {
    res.pts[dk] = []; res.share[dk] = []; res.rivals[dk] = []; res.titles[dk] = [];
    let prevShare = .1;
    D.HOURS.forEach((h, i) => {
      const hut = D.HUT[dk][i] * era; res.hut[dk] = res.hut[dk] || []; res.hut[dk][i] = hut;
      const sport = E.sportInSlot(dk, h);
      let attr, title;
      if (sport) { attr = U.clamp(sport.pts / 30, .3, 1.4) * (.75 + tv.brand / 400); title = sport.name; }
      else {
        const pr = tv.progs[tv.grid[dk][i]];
        if (!pr) { attr = .05; title = '(fora do ar)'; }
        else { attr = E.progAttr(pr, h, dk); title = pr.title; }
      }
      attr = attr * (.55 + .45 * tv.brand / 100) + .35 * prevShare;
      const rows = rivals.map(r => {
        const s = E.rivalShow(r.name, dk, h, y);
        let a = r.str / 100 * (s ? s.mult : 1);
        a *= 1 + ((U.hashStr(r.name + G.t + dk + h) % 9) - 4) / 100;
        return { name: r.name, a, show: s ? s.title : null, color: r.color };
      });
      const k = 4; const ex = rows.map(r => Math.exp(k * r.a)); const mine = Math.exp(k * attr);
      const tot = U.sum(ex) + mine;
      const share = mine / tot;
      const pts = hut * (1 - others) * share * U.rr(.96, 1.04);
      res.pts[dk][i] = pts; res.share[dk][i] = share; res.titles[dk][i] = title;
      res.rivals[dk][i] = rows.map((r, j) => ({ name: r.name, show: r.show, pts: hut * (1 - others) * ex[j] / tot, color: r.color }));
      prevShare = share;
    });
  });
  return res;
};
// receita publicitária semanal
E.tvAdRevenue = (rate) => {
  const tv = G.tv; const cpp = E.tvCPP(); let rev = 0;
  const byProg = {};
  E.DAYS.forEach(([dk]) => D.HOURS.forEach((h, i) => {
    const pts = rate.pts[dk][i]; const share = rate.share[dk][i];
    const occ = U.clamp(.22 + share * 1.1 + tv.discount * .65 + tv.brand / 500, .08, .97);
    const r = pts * cpp * E.insertsPerHour(h) * E.DAY_COUNT[dk] * occ * (1 - tv.discount) * (.4 + .6 * tv.coverage) * (h >= 19 && h <= 22 ? 1.25 : 1) * .45 * (G.flags.adShock ? G.flags.adShock.f : 1);
    rev += r; const id = tv.grid[dk][i]; if (id) byProg[id] = (byProg[id] || 0) + r;
  }));
  return { rev, byProg };
};
E.tvWeeklyOverhead = () => E.real(180000) * (D.COUNTRIES[G.country].cpp / 8500) * (.5 + G.tv.coverage) * (G.country === 'US' ? 1.5 : 1);

E.tickTV = () => {
  const tv = G.tv; if (!tv) return;
  const rate = E.tvRate(); tv.week = rate;
  const ads = E.tvAdRevenue(rate);
  E.ledgerAdd(ads.rev, 'publicidade');
  // custos de programação por episódio exibido
  let progCost = 0, lease = 0;
  const airedDays = {};
  E.DAYS.forEach(([dk]) => { const seen = new Set(); D.HOURS.forEach((h, i) => { const id = tv.grid[dk][i]; if (!id || seen.has(id) || E.sportInSlot(dk, h)) return; seen.add(id); airedDays[id] = (airedDays[id] || 0) + E.DAY_COUNT[dk]; }); });
  Object.entries(airedDays).forEach(([id, n]) => {
    const pr = tv.progs[id]; if (!pr) return;
    const eps = Math.min(n, pr.eps - pr.aired); if (eps <= 0) return;
    pr.aired += eps;
    const c = pr.costPerEp * eps;
    if (c < 0) lease += -c;
    else if (pr.pid && c > 0) E.ledgerAdd(-c, 'produção', null, pr.pid);
    else progCost += c;
    // audiência do programa
    let s = 0, n2 = 0, peak = 0;
    E.DAYS.forEach(([dk]) => D.HOURS.forEach((h, i) => { if (tv.grid[dk][i] === id) { s += rate.pts[dk][i] * E.DAY_COUNT[dk]; n2 += E.DAY_COUNT[dk]; peak = Math.max(peak, rate.pts[dk][i]); } }));
    const avg = n2 ? s / n2 : 0;
    pr.hist.push(+avg.toFixed(2)); if (pr.hist.length > 200) pr.hist.shift();
    pr.avg = U.avg(pr.hist); pr.peak = Math.max(pr.peak || 0, peak);
    pr.lastRev = ads.byProg[id] || 0;
    if (pr.pid) { const p = G.projects.find(x => x.id === pr.pid); if (p) { p.ratings = p.ratings || []; p.ratings.push(+avg.toFixed(2)); if (p.money) { p.money.rev += pr.lastRev; p.money.by.publicidade = (p.money.by.publicidade || 0) + pr.lastRev; } } }
    if (pr.src === 'own' && pr.type === 'novela') E.novelaFeedback(pr, avg);
    if (pr.aired >= pr.eps) E.tvProgEnded(pr);
  });
  if (progCost > 0) E.ledgerAdd(-progCost, 'programação');
  if (lease > 0) E.ledgerAdd(lease, 'arrendamento');
  E.ledgerAdd(-E.tvWeeklyOverhead(), 'operação da emissora');
  // marca da emissora acompanha a audiência
  const all = [].concat(rate.share.wd, rate.share.sa, rate.share.su);
  const prime = [19, 20, 21, 22].map(h => D.HOURS.indexOf(h));
  const primeShare = U.avg(prime, i => rate.share.wd[i]);
  const avgShare = U.avg(all);
  tv.brand = U.clamp(tv.brand + ((avgShare * 0.6 + primeShare * 0.4) * 220 - tv.brand) * .015, 3, 99);
  const avgPts = U.avg([].concat(rate.pts.wd, rate.pts.sa, rate.pts.su));
  const primePts = U.avg(prime, i => rate.pts.wd[i]);
  tv.hist.push({ t: G.t, avg: avgPts, prime: primePts, share: avgShare, rev: ads.rev + lease, brand: tv.brand });
  if (tv.hist.length > 520) tv.hist.shift();
  // liderança de audiência
  const leader = E.tvLeaderPrime(rate);
  if (leader === 'me' && !tv.ledOnce) { tv.ledOnce = true; E.addNews(`Ibope: ${tv.name} lidera o horário nobre pela primeira vez!`, 'tv', { tone: 'good', outlet: U.pick(D.OUTLETS[G.country] || D.OUTLETS.trade) }); }
  tv.live = { d: 0, h: tv.live ? tv.live.h : 14 };
};
E.tvLeaderPrime = rate => {
  const i = D.HOURS.indexOf(21); const mine = rate.pts.wd[i];
  const best = Math.max(...rate.rivals.wd[i].map(r => r.pts));
  return mine > best ? 'me' : rate.rivals.wd[i].find(r => r.pts === best).name;
};
E.tvProgEnded = pr => {
  const tv = G.tv; const filler = E.tvFillerId();
  E.DAYS.forEach(([dk]) => tv.grid[dk].forEach((x, i) => { if (x === pr.id) tv.grid[dk][i] = filler; }));
  pr.ended = G.t;
  if (pr.pid) {
    const p = G.projects.find(x => x.id === pr.pid);
    if (p && p.phase === 'running') {
      p.phase = 'done'; p.tvAvg = pr.avg; p.tvPeak = pr.peak;
      const rel = pr.avg / Math.max(.5, E.slotBenchmark(pr.type));
      p.result = rel > 1.5 ? 'Fenômeno de audiência' : rel > 1.15 ? 'Sucesso de audiência' : rel > .85 ? 'Audiência regular' : 'Fracasso de audiência';
      E.repAdd(U.clamp((rel - 1) * 6, -5, 8));
      E.applyCareer(Object.assign(p, { roi: rel * 1.3, critic: p.critic || p.q.artistic, audience: p.audience || p.q.entertainment }));
      E.addNews(`Último capítulo de "${p.title}": média de ${pr.avg.toFixed(1)} pontos e pico de ${pr.peak.toFixed(1)}. ${p.result}.`, 'tv', { pid: p.id, tone: rel >= 1 ? 'good' : 'bad', outlet: U.pick(D.OUTLETS[G.country] || D.OUTLETS.trade) });
      if (rel > 1.2 && p.format !== 'novela') E.addDecision({ title: `Nova temporada de "${p.title}"?`, text: 'A audiência pede mais. Abrir o assistente com elenco e equipe mantidos.', options: [{ label: 'Criar nova temporada', fx: 'openSequel', args: { pid: p.id } }, { label: 'Encerrar' }], def: 1, expires: G.t + 8 });
    }
  } else if (pr.src !== 'house' && pr.src !== 'lease') { delete tv.progs[pr.id]; }
};
E.slotBenchmark = type => {
  const y = E.year(); const base = { novela: 14, reality: 12, telejornal: 10, auditorio: 9, humor: 9, serie: 8, filme: 8, talk: 5, infantil: 5, enlatado: 6, reprise: 5, esporte: 12, religioso: 1 }[type] || 7;
  return base * E.hutEra(y) * (1 - E.othersShare(G.country, y)) * (G.country === 'BR' ? 1 : .8);
};
// novela: obra aberta
E.novelaFeedback = (pr, avg) => {
  const prog = pr.aired / Math.max(1, pr.eps);
  const rel = avg / Math.max(.5, E.slotBenchmark('novela'));
  if (!pr.fb25 && prog >= .25) {
    pr.fb25 = true;
    if (rel < .8) E.addDecision({ title: `"${pr.title}" está com audiência baixa`, text: `Média de ${avg.toFixed(1)} pontos. O autor sugere mudar o rumo: novo vilão, reviravolta e núcleo cômico.`, options: [{ label: 'Mudar o rumo da história', fx: 'novelaTwist', args: { id: pr.id } }, { label: 'Encurtar a novela (−20%)', fx: 'novelaLen', args: { id: pr.id, f: .8 } }, { label: 'Manter' }], def: 2, expires: G.t + 3 });
    else if (rel > 1.2) E.addDecision({ title: `"${pr.title}" é um sucesso`, text: `Média de ${avg.toFixed(1)} pontos. Esticar a novela rende mais faturamento (custa mais capítulos).`, options: [{ label: 'Esticar (+20% capítulos)', fx: 'novelaLen', args: { id: pr.id, f: 1.2 } }, { label: 'Manter o planejado' }], def: 1, expires: G.t + 3 });
  }
  if (!pr.fb60 && prog >= .6 && rel > .9) {
    pr.fb60 = true;
    E.addDecision({ title: `Clímax de "${pr.title}"`, text: 'O público quer saber o mistério da novela. Criar um "Quem matou?" para a reta final?', options: [{ label: 'Criar o mistério (+audiência no fim)', fx: 'novelaMystery', args: { id: pr.id } }, { label: 'Seguir o roteiro' }], def: 1, expires: G.t + 3 });
  }
};
E.FX.novelaTwist = a => { const pr = G.tv && G.tv.progs[a.id]; if (!pr) return; const d = U.rr(-4, 14); pr.appeal = U.clamp(pr.appeal + d, 5, 98); if (pr.pid) E.ledgerAdd(-pr.costPerEp * 3, 'produção', `Mudança de rumo em "${pr.title}"`, pr.pid); E.addNews(d > 4 ? `A virada de "${pr.title}" agrada o público.` : `Mudança em "${pr.title}" não convence.`, 'tv', { tone: d > 4 ? 'good' : 'bad' }); };
E.FX.novelaLen = a => { const pr = G.tv && G.tv.progs[a.id]; if (!pr) return; const old = pr.eps; pr.eps = Math.max(pr.aired + 6, Math.round(pr.eps * a.f)); if (pr.pid) { const p = G.projects.find(x => x.id === pr.pid); if (p) p.eps = pr.eps; } E.addNews(`"${pr.title}" passa de ${old} para ${pr.eps} capítulos.`, 'tv', {}); };
E.FX.novelaMystery = a => { const pr = G.tv && G.tv.progs[a.id]; if (!pr) return; pr.buzz = .12; E.addNews(`"Quem matou?" de "${pr.title}" vira assunto nacional.`, 'tv', { tone: 'good' }); };

// curva minuto a minuto (Ibope em tempo real) para a visão ao vivo
E.tvMinuteCurve = (dk, hi) => {
  const w = G.tv.week; if (!w) return [];
  const base = w.pts[dk][hi]; const prev = hi > 0 ? w.pts[dk][hi - 1] : base; const next = hi < 21 ? w.pts[dk][hi + 1] : base;
  const rnd = U.mulberry32(U.hashStr(G.t + dk + hi));
  const out = []; let drift = 0;
  for (let m = 0; m < 60; m++) {
    const lerpV = m < 10 ? U.lerp(prev, base, m / 10) : m > 50 ? U.lerp(base, next, (m - 50) / 10) : base;
    drift = drift * .9 + (rnd() - .5) * .12 * base;
    const brk = (m >= 18 && m < 22) || (m >= 38 && m < 42) ? .9 : 1;
    out.push(Math.max(0, lerpV * brk + drift));
  }
  return out;
};
E.tvLiveStep = (hours) => {
  const L = G.tv.live; let h = L.h + hours; let d = L.d; let tick = false;
  while (h >= 22) { h -= 22; d++; }
  if (d >= 7) { d = 0; tick = true; }
  G.tv.live = { d, h };
  return tick;
};

// ---------- canais pagos ----------
E.payHH = (c = G.country, y = E.year()) => {
  const C = D.COUNTRIES[c]; if (!C.pay || y < C.pay) return 0;
  const yrs = y - C.pay; let pen = U.interp([[0, 0], [5, .05], [15, .18], [25, .3], [32, .27], [40, .2]], yrs);
  if (c === 'US') pen = U.interp([[1975, .12], [1985, .45], [1995, .65], [2010, .85], [2015, .8], [2020, .65], [2026, .45]], y);
  if (c === 'UK') pen *= 1.6;
  return E.tvHH(c, y) * Math.min(.9, pen);
};
E.PAY_NICHES = [['filmes', 'Filmes'], ['series', 'Séries'], ['infantil', 'Infantil'], ['esportes', 'Esportes'], ['noticias', 'Notícias 24h'], ['variedades', 'Variedades'], ['documentarios', 'Documentários']];
E.payLaunchCost = () => E.real(8e6) * (D.COUNTRIES[G.country].cpp / 8500);
E.launchPayChannel = (name, niche) => {
  const cost = E.payLaunchCost(); if (G.cash < cost || E.payHH() <= 0) return false;
  E.ledgerAdd(-cost, 'canais pagos', `Lançamento do canal ${name}`);
  G.paytv.push({ id: U.uid('pc'), name, niche, launched: G.t, reach: .15, quality: 40, hist: [] });
  E.addNews(`${G.company.name} lança o canal pago ${name}.`, 'company', {});
  return true;
};
E.tickPayTV = () => {
  if (!G.paytv || !G.paytv.length) return;
  const hh = E.payHH(); const y = E.year();
  const lib = G.projects.filter(p => p.phase === 'done' || p.phase === 'running').length;
  G.paytv.forEach(ch => {
    ch.quality = U.clamp(30 + Math.sqrt(lib) * 6 + (G.reputation - 30) * .3, 10, 95);
    ch.reach = U.clamp(ch.reach + (ch.quality / 100 * .8 - ch.reach) * .02, .05, .85);
    const fee = E.real(.35) * U.interp(D.COUNTRIES[G.country].tkRatio, y) * (ch.niche === 'esportes' ? 3 : ch.niche === 'filmes' ? 1.6 : 1);
    const rev = hh * ch.reach * fee * 12 / 52;
    const cost = E.real(60000) * (D.COUNTRIES[G.country].cpp / 8500) * (ch.niche === 'esportes' ? 3 : 1);
    E.ledgerAdd(rev, 'canais pagos'); E.ledgerAdd(-cost, 'canais pagos');
    ch.hist.push({ t: G.t, rev, subs: hh * ch.reach }); if (ch.hist.length > 260) ch.hist.shift();
  });
};
