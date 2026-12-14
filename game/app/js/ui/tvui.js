/* Magnata — telas da emissora (grade, ao vivo, programas, compras, comercial, canais pagos) e do streaming */
'use strict';
const dayName = d => ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'][d];

UI.S.tv = (pr) => {
  if (!G.tv) {
    const can = E.hasTV(G.country, E.year());
    return `${UI.head('Emissora de TV', 'Monte uma rede de televisão aberta com grade de 24 horas.')}<div class="hero"><h2>Fundar uma emissora</h2><p class="muted">${can ? `Custo de fundação: <b>${UI.money(E.tvLaunchCost())}</b>. Você começa com cobertura de 35% do país e programação própria barata.` : 'A televisão ainda não chegou ao seu país.'}</p>${can ? `<div class="row mt"><input class="inp" style="max-width:320px" id="tvName" value="Rede ${h(G.company.name.split(' ')[0])}"><button class="btn pri lg" data-a="tvFound">📡 Fundar emissora</button></div>` : ''}</div>`;
  }
  const tab = pr.tab || 'grid'; const tv = G.tv;
  const tabs = [['grid', '🗓️ Grade'], ['live', '🔴 Ao vivo (Ibope)'], ['progs', '📺 Programas'], ['buy', '🛒 Comprar programação'], ['sales', '💼 Comercial'], ['pay', '📦 Canais pagos']];
  const last = tv.hist[tv.hist.length - 1];
  const kpis = `<div class="grid g5 mb"><div class="card"><div class="kpi"><span class="k">Média do dia</span><span class="v">${last ? last.avg.toFixed(1) : '—'}</span><span class="d">pontos</span></div></div><div class="card"><div class="kpi"><span class="k">Horário nobre</span><span class="v">${last ? last.prime.toFixed(1) : '—'}</span><span class="d">pontos (seg–sex 19h–23h)</span></div></div><div class="card"><div class="kpi"><span class="k">Participação</span><span class="v">${last ? U.pct(last.share) : '—'}</span><span class="d">share médio</span></div></div><div class="card"><div class="kpi"><span class="k">Receita / semana</span><span class="v">${last ? UI.money(last.rev) : '—'}</span></div></div><div class="card"><div class="kpi"><span class="k">Força da marca</span><span class="v">${Math.round(tv.brand)}</span><span class="d">cobertura ${Math.round(tv.coverage * 100)}%</span></div></div></div>`;
  let body = '';
  if (tab === 'grid') body = UI.tvGrid();
  else if (tab === 'live') body = UI.tvLive();
  else if (tab === 'progs') body = UI.tvProgs();
  else if (tab === 'buy') body = UI.tvBuy(pr.sub || 'canned');
  else if (tab === 'sales') body = UI.tvSales();
  else body = UI.payTV();
  return `${UI.head(h(tv.name), `${D.COUNTRIES[G.country].name} · 1 ponto = ${U.num(E.mainHH(G.country, E.year()) / 100)} domicílios na ${D.COUNTRIES[G.country].mainMarket}`, `<span class="chip" style="border-color:${tv.color}">📡 no ar desde ${E.year(tv.launched)}</span>`)}${kpis}<div class="tabs">${tabs.map(([k, n]) => `<button class="${tab === k ? 'on' : ''}" data-a="tab" data-v="${k}">${n}</button>`).join('')}</div>${body}`;
};
UI.A.tvFound = () => { const n = (UI.$('#tvName').value || 'Rede ' + G.company.name).trim(); if (E.launchTV(n)) { UI.toast(`${n} está no ar!`, 'good'); UI.refresh(); } else UI.toast('Caixa insuficiente.', 'bad'); };
UI.tvGrid = () => {
  const tv = G.tv; const w = tv.week;
  return `<div class="grid" style="grid-template-columns:1fr 340px;align-items:start"><div class="card"><div class="tvgrid"><div></div>${E.DAYS.map(([, n]) => `<div class="hd">${n}</div>`).join('')}${D.HOURS.map((hh, i) => `<div class="hh">${String(hh).padStart(2, '0')}h</div>${E.DAYS.map(([dk]) => { const sp = E.sportInSlot(dk, hh); const pr = tv.progs[tv.grid[dk][i]]; const pts = w ? w.pts[dk][i] : null; const lead = w ? Math.max(...w.rivals[dk][i].map(r => r.pts)) : 0; const sel = UI.tvSel && UI.tvSel[0] === dk && UI.tvSel[1] === i; return `<div class="slot ${hh >= 19 && hh <= 22 ? 'prime' : ''} ${sp ? 'sport' : ''} ${sel ? 'sel' : ''}" data-a="tvSlot" data-dk="${dk}" data-i="${i}" title="${pr ? h(pr.title) : ''}">${pr ? (E.TV_TYPES[pr.type] || {}).icon || '' : ''}<span class="nm">${sp ? '⚽ ' + h(sp.name) : pr ? h(pr.title) : '<span class="faint">fora do ar</span>'}</span>${pts != null ? `<span class="pt ${pts >= lead ? 'good' : ''}">${pts.toFixed(1)}</span>` : ''}</div>`; }).join('')}`).join('')}</div><div class="tiny muted mt8">Números = pontos de audiência da última semana (verde = líder no horário). Clique num horário para trocar o programa.</div></div>
    <div class="col costbox">${UI.tvSlotPanel()}</div></div>`;
};
UI.A.tvSlot = d => { UI.tvSel = [d.dk, +d.i]; UI.keepScroll = true; UI.renderMain(); };
UI.tvSlotPanel = () => {
  const tv = G.tv; if (!UI.tvSel) return `<div class="card"><h3>Grade</h3><p class="small muted">Selecione um horário para ver a concorrência e trocar a programação.</p><div class="note">Dica: novelas rendem mais entre 18h e 22h; telejornais às 7h, 12h e 20h; infantis de manhã; talk shows depois das 23h.</div></div>`;
  const [dk, i] = UI.tvSel; const hh = D.HOURS[i]; const w = tv.week; const cur = tv.progs[tv.grid[dk][i]];
  const rivals = w ? w.rivals[dk][i].slice().sort((a, b) => b.pts - a.pts) : [];
  const progs = Object.values(tv.progs).filter(p => p.aired < p.eps);
  return `<div class="card glow"><h3>${E.DAYS.find(x => x[0] === dk)[1]} · ${String(hh).padStart(2, '0')}h <span class="act tag">${D.SLOT_NAMES(hh)}</span></h3>
    <div class="small">No ar: <b>${cur ? h(cur.title) : '—'}</b>${w ? ` · ${w.pts[dk][i].toFixed(1)} pts · share ${U.pct(w.share[dk][i])}` : ''}</div>
    ${rivals.length ? `<div class="mt8">${rivals.map(r => `<div class="row small" style="padding:3px 0"><i style="width:8px;height:8px;border-radius:2px;background:${r.color}"></i><span class="grow">${h(r.name)}${r.show ? ` — <span class="muted">${h(r.show)}</span>` : ''}</span><b>${r.pts.toFixed(1)}</b></div>`).join('')}</div>` : ''}
    <label class="lb mt">Colocar neste horário</label><div style="max-height:320px;overflow:auto" class="list">${progs.map(p => `<div class="it click" data-a="tvPut" data-id="${p.id}"><span>${(E.TV_TYPES[p.type] || {}).icon || ''}</span><div class="grow"><b class="small">${h(p.title)}</b><div class="tiny muted">${(E.TV_TYPES[p.type] || {}).name} · apelo ${Math.round(p.appeal)} · encaixe ${E.slotFit(p.type, hh) >= 1.05 ? '<span class="good">ótimo</span>' : E.slotFit(p.type, hh) < .8 ? '<span class="bad">ruim</span>' : 'ok'}${p.eps < 9999 ? ` · ${p.eps - p.aired} eps.` : ''}</div></div></div>`).join('')}</div>
    <div class="row mt8"><button class="btn sm" data-a="tvPutRow">Aplicar seg–sex inteiro</button><button class="btn sm ghost" data-a="tvPut" data-id="">Tirar do ar</button></div></div>`;
};
UI.A.tvPut = d => { const [dk, i] = UI.tvSel; E.tvPlace(dk, i, d.id || null); UI.keepScroll = true; UI.renderMain(); };
UI.A.tvPutRow = () => { const [dk, i] = UI.tvSel; const id = G.tv.grid[dk][i]; ['wd', 'sa'].forEach(k => { if (k === 'wd' || dk === 'sa') E.tvPlace(k, i, id); }); UI.toast('Aplicado.', 'good'); UI.keepScroll = true; UI.renderMain(); };
UI.tvLive = () => {
  const tv = G.tv; const L = tv.live; const dk = E.WEEKDAY_KEYS[L.d]; const w = tv.week;
  if (!w) return '<div class="empty">Avance uma semana para começar a medir a audiência.</div>';
  const hh = D.HOURS[L.h]; const curve = E.tvMinuteCurve(dk, L.h);
  const rivals = w.rivals[dk][L.h];
  const series = [{ name: tv.name, color: 'var(--accent2)', area: true, data: curve.map((v, m) => [m, v]) }].concat(rivals.slice().sort((a, b) => b.pts - a.pts).slice(0, 3).map(r => { const rnd = U.mulberry32(U.hashStr(r.name + G.t + L.h)); let dr = 0; return { name: r.name, color: r.color, data: curve.map((v, m) => { dr = dr * .9 + (rnd() - .5) * .1 * r.pts; return [m, Math.max(0, r.pts + dr)]; }) }; }));
  const pr = tv.progs[tv.grid[dk][L.h]]; const sp = E.sportInSlot(dk, hh);
  const day = D.HOURS.map((x, i) => [i, w.pts[dk][i]]);
  return `<div class="grid" style="grid-template-columns:1.6fr 1fr"><div class="card"><div class="row between"><h3><span class="live">AO VIVO</span> ${dayName(L.d)} · ${String(hh).padStart(2, '0')}:00–${String((hh + 1) % 24).padStart(2, '0')}:00</h3><div class="row"><button class="btn sm" data-a="tvLive" data-n="1">+1 hora</button><button class="btn sm" data-a="tvLive" data-n="22">+1 dia</button></div></div>
    <div class="big mt8"><b>${sp ? '⚽ ' + h(sp.name) : pr ? h(pr.title) : 'Fora do ar'}</b></div>
    ${U.lineChart(series, { h: 260, fy: v => v.toFixed(1), fx: m => ':' + String(Math.round(m)).padStart(2, '0'), xticks: 7 })}<div class="tiny muted">Ibope minuto a minuto (prévia). Quedas aos :18 e :38 são intervalos comerciais.</div></div>
    <div class="col"><div class="card"><h3>Ranking da hora</h3>${[{ name: tv.name, pts: w.pts[dk][L.h], color: tv.color, mine: true }].concat(rivals).sort((a, b) => b.pts - a.pts).map((r, i) => `<div class="row" style="padding:6px 0;border-bottom:1px solid var(--line)"><span class="display" style="font-size:22px;width:24px;color:var(--faint)">${i + 1}</span><i style="width:10px;height:10px;border-radius:3px;background:${r.color}"></i><span class="grow ${r.mine ? 'good' : ''}"><b>${h(r.name)}</b>${r.show ? `<div class="tiny muted">${h(r.show)}</div>` : ''}</span><b class="display" style="font-size:22px">${r.pts.toFixed(1)}</b></div>`).join('')}</div>
    <div class="card"><h3>Curva do dia</h3>${U.barChart(day.map(([i, v]) => ({ label: String(D.HOURS[i]), value: v })), { h: 160, fy: v => v.toFixed(0) })}</div></div></div>`;
};
UI.A.tvLive = d => { const tick = E.tvLiveStep(+d.n); if (tick) UI.advance(1); else { UI.keepScroll = true; UI.renderMain(); } };
UI.tvProgs = () => {
  const list = Object.values(G.tv.progs).sort((a, b) => (b.avg || 0) - (a.avg || 0));
  return `<div class="card pad0"><table class="tb"><tr><th>Programa</th><th>Tipo</th><th>Origem</th><th class="num">Apelo</th><th class="num">Média</th><th class="num">Pico</th><th class="num">Episódios</th><th class="num">Custo/ep.</th><th>Tendência</th><th></th></tr>${list.map(p => `<tr><td><b>${h(p.title)}</b></td><td>${(E.TV_TYPES[p.type] || {}).icon || ''} ${(E.TV_TYPES[p.type] || {}).name || p.type}</td><td class="small muted">${{ own: 'Produção própria', house: 'Da casa', canned: 'Enlatado', filmpack: 'Pacote de filmes', lease: 'Arrendado', reprise: 'Reprise' }[p.src] || p.src}</td><td class="num">${Math.round(p.appeal)}</td><td class="num">${p.avg ? p.avg.toFixed(1) : '—'}</td><td class="num">${p.peak ? p.peak.toFixed(1) : '—'}</td><td class="num">${p.eps > 9000 ? '∞' : `${p.aired}/${p.eps}`}</td><td class="num">${p.costPerEp < 0 ? '<span class="good">+' + UI.money(-p.costPerEp) + '</span>' : UI.money(p.costPerEp)}</td><td>${U.sparkline(p.hist.slice(-20), 'var(--accent2)', 90, 24)}</td><td>${p.pid ? `<button class="btn sm ghost" data-a="openProject" data-id="${p.pid}">Ver</button>` : ''}${p.src !== 'own' ? `<button class="btn sm ghost" data-a="tvDel" data-id="${p.id}">✕</button>` : ''}</td></tr>`).join('')}</table></div>`;
};
UI.A.tvDel = d => UI.confirm('Remover programa?', 'Ele sai da grade e da lista (licenças não são reembolsadas).', () => E.tvRemoveProg(d.id), 'Remover');
UI.tvBuy = (sub) => {
  const tabs = `<div class="seg mb">${[['canned', '📦 Séries, novelas e animes'], ['films', '🎬 Pacotes de filmes'], ['sports', '⚽ Esportes'], ['lease', '⛪ Arrendar horário']].map(([k, n]) => `<button class="${sub === k ? 'on' : ''}" data-a="tab" data-k="sub" data-v="${k}">${n}</button>`).join('')}</div>`;
  let body = '';
  if (sub === 'canned') { const list = E.cannedAvailable().sort((a, b) => E.cannedAppeal(b) - E.cannedAppeal(a)); body = `<div class="card pad0"><div class="scroll" style="max-height:none"><table class="tb"><tr><th>Título</th><th>Origem</th><th>Ano</th><th>Tipo</th><th class="num">Episódios</th><th class="num">Apelo hoje</th><th class="num">Licença</th><th></th></tr>${list.map(c => `<tr><td><b>${h(c.title)}</b></td><td>${E.flagOf(c.origin)}</td><td>${c.year}</td><td>${h(c.type)}</td><td class="num">${c.eps}</td><td class="num">${Math.round(E.cannedAppeal(c))}</td><td class="num">${UI.money(E.cannedPrice(c))}</td><td><button class="btn sm" data-a="tvBuyCanned" data-id="${c.id}">Licenciar</button></td></tr>`).join('')}</table></div></div>`; }
  else if (sub === 'films') body = `<div class="grid g3">${E.filmPackOptions().map(o => `<div class="card"><h3>🎬 ${o.name}</h3><div class="small muted">${o.sample.map(h).join(' · ')}…</div><div class="kpi mt"><span class="k">Apelo médio</span><span class="v">${Math.round(o.appeal)}</span></div><button class="btn pri mt" data-a="tvBuyFilms" data-n="${o.n}">Comprar ${UI.money(o.price)}</button></div>`).join('')}</div>`;
  else if (sub === 'sports') body = `<div class="grid g3">${E.sportsAvailable().map(s => { const owned = G.tv.sports.filter(x => x.id === s.id).map(x => x.year); return `<div class="card"><h3>⚽ ${h(s.name)}</h3><div class="small muted">Audiência típica: ${s.pts} pts · semanas ${s.weeks[0] + 1}–${s.weeks[1] + 1}${s.every ? ' · a cada ' + s.every + ' anos' : ''}</div>${owned.length ? `<div class="tag good mt8">direitos: ${owned.join(', ')}</div>` : ''}<button class="btn pri mt" data-a="tvBuySport" data-id="${s.id}">Comprar temporada ${UI.money(E.sportPrice(s))}</button></div>`; }).join('') || '<div class="empty">Nenhum evento esportivo disponível.</div>'}</div>`;
  else body = `<div class="card"><h3>⛪ Arrendar horário</h3><p class="muted">Igrejas e programas de televendas pagam para ocupar horários da madrugada e manhã. Rende ${UI.money(E.tvLeaseOffer())} por dia de exibição, mas a audiência é quase zero.</p><button class="btn pri" data-a="tvLease">Aceitar proposta de arrendamento</button></div>`;
  return tabs + body;
};
UI.A.tvBuyCanned = d => { if (E.tvBuyCanned(d.id)) { UI.toast('Licenciado! Coloque na grade.', 'good'); UI.refresh(); } else UI.toast('Caixa insuficiente.', 'bad'); };
UI.A.tvBuyFilms = d => { if (E.tvBuyFilmPack(+d.n)) { UI.toast('Pacote comprado!', 'good'); UI.refresh(); } else UI.toast('Caixa insuficiente.', 'bad'); };
UI.A.tvBuySport = d => { if (E.tvBuySport(d.id)) { UI.toast('Direitos garantidos! Os jogos entram automaticamente na grade.', 'good'); UI.refresh(); } else UI.toast('Caixa insuficiente ou já comprado.', 'bad'); };
UI.A.tvLease = () => { E.tvAddLease(); UI.toast('Contrato fechado. Coloque o programa arrendado na grade.', 'good'); UI.refresh(); };
UI.tvSales = () => {
  const tv = G.tv; const hist = tv.hist.slice(-104);
  const affCost = E.real(6e6) * (D.COUNTRIES[G.country].cpp / 8500) * (1 + tv.coverage);
  return `<div class="grid g2"><div class="card"><h3>💼 Política comercial</h3><label class="lb">Desconto sobre a tabela (BV): <b style="color:var(--text)">${Math.round(tv.discount * 100)}%</b></label><input type="range" min="0" max=".7" step=".05" value="${tv.discount}" data-i="tvDisc"><div class="tiny muted">Desconto alto lota os intervalos; desconto baixo cobra caro mas sobra espaço. CPP (custo por ponto, 30s): ${UI.money(E.tvCPP())}.</div>
    <h3 class="mt">📡 Cobertura nacional: ${Math.round(tv.coverage * 100)}%</h3><div class="bar"><i style="width:${tv.coverage * 100}%"></i></div><p class="small muted mt8">Afiliadas e repetidoras ampliam o alcance e o faturamento nacional.</p><button class="btn pri" data-a="tvAff" ${tv.coverage >= .99 ? 'disabled' : ''}>Comprar afiliadas (+10%) — ${UI.money(affCost)}</button></div>
    <div class="card"><h3>Audiência e receita</h3>${U.lineChart([{ name: 'Média do dia', color: 'var(--accent)', data: hist.map(x => [x.t, x.avg]) }, { name: 'Horário nobre', color: 'var(--accent2)', data: hist.map(x => [x.t, x.prime]) }], { h: 180, fy: v => v.toFixed(1), fx: t => E.fmtMonth(t), xticks: 4 })}${U.lineChart([{ name: 'Receita semanal', color: 'var(--good)', area: true, data: hist.map(x => [x.t, x.rev]) }], { h: 160, fy: v => UI.money(v), fx: t => E.fmtMonth(t), xticks: 4 })}</div></div>`;
};
UI.I.tvDisc = (el, e, type) => { G.tv.discount = +el.value; if (type === 'change') { UI.keepScroll = true; UI.renderMain(); } };
UI.A.tvAff = () => { const c = E.real(6e6) * (D.COUNTRIES[G.country].cpp / 8500) * (1 + G.tv.coverage); if (G.cash < c) return UI.toast('Caixa insuficiente.', 'bad'); E.ledgerAdd(-c, 'emissora', 'Compra de afiliadas'); G.tv.coverage = Math.min(1, G.tv.coverage + .1); UI.refresh(); };
UI.payTV = () => {
  const hh = E.payHH();
  if (!hh) return `<div class="empty">A TV por assinatura ainda não chegou a ${D.COUNTRIES[G.country].name} (chega em ${D.COUNTRIES[G.country].pay}).</div>`;
  return `<div class="grid g2"><div class="card"><h3>📦 Lançar canal pago</h3><p class="small muted">${U.compact(hh)} domicílios assinantes · operadoras: ${(D.PAYTV[G.country] || []).join(', ')}.</p><input class="inp" id="payName" placeholder="Nome do canal" value="${h(G.company.name.split(' ')[0])} ${U.pick(['Plus', 'Max', 'Mix', 'Premium', 'Cine'])}"><div class="seg mt8" id="payNiche">${E.PAY_NICHES.map(([k, n], i) => `<button class="${(UI.payNiche || 'filmes') === k ? 'on' : ''}" data-a="payNiche" data-v="${k}">${n}</button>`).join('')}</div><button class="btn pri mt" data-a="payLaunch">Lançar (${UI.money(E.payLaunchCost())})</button></div>
    <div class="card"><h3>Seus canais</h3>${G.paytv.length ? G.paytv.map(c => { const l = c.hist[c.hist.length - 1]; return `<div class="row" style="padding:8px 0;border-bottom:1px solid var(--line)"><b class="grow">${h(c.name)} <span class="tag">${E.PAY_NICHES.find(n => n[0] === c.niche)[1]}</span></b><span class="small">${l ? U.compact(l.subs) + ' assinantes · ' + UI.money(l.rev) + '/sem.' : 'novo'}</span></div>`; }).join('') : '<div class="muted">Nenhum canal pago.</div>'}</div></div>`;
};
UI.A.payNiche = d => { UI.payNiche = d.v; UI.keepScroll = true; UI.renderMain(); };
UI.A.payLaunch = () => { const n = UI.$('#payName').value.trim() || 'Canal'; if (E.launchPayChannel(n, UI.payNiche || 'filmes')) { UI.toast('Canal lançado!', 'good'); UI.refresh(); } else UI.toast('Caixa insuficiente.', 'bad'); };

// ---------- streaming ----------
const CAPITALS = { BR: [-46.6, -23.5], US: [-98, 39], UK: [-1.5, 52.5], MX: [-99.1, 19.4], FR: [2.35, 46.8], KR: [127.8, 36.5], IT: [12.5, 42.8], PT: [-8.2, 39.6] };
UI.S.stream = (pr) => {
  if (!G.stream) {
    const can = E.year() >= 2007;
    return `${UI.head('Streaming', 'Lance seu serviço de vídeo sob demanda.')}<div class="hero"><h2>Lançar um streaming</h2><p class="muted">${can ? `Custo de lançamento em ${D.COUNTRIES[G.country].name}: <b>${UI.money(E.streamLaunchCost(G.country))}</b>. Seus filmes e séries viram catálogo.` : 'O streaming só se torna viável a partir de 2007.'}</p>${can ? `<div class="row mt"><input class="inp" style="max-width:320px" id="stName" value="${h(G.company.name.split(' ')[0])}+"><button class="btn pri lg" data-a="stFound">▶️ Lançar</button></div>` : ''}</div>`;
  }
  const tab = pr.tab || 'overview'; const s = G.stream; const last = s.hist[s.hist.length - 1];
  const tabs = [['overview', 'Visão geral'], ['top10', '🔟 Top 10 global'], ['catalog', '🎞️ Catálogo'], ['license', '🛒 Licenciar'], ['world', '🌍 Países'], ['comp', '⚔️ Concorrência']];
  let body = '';
  if (tab === 'overview') {
    const hist = s.hist.slice(-156);
    body = `<div class="grid g4 mb"><div class="card"><div class="kpi"><span class="k">Assinantes</span><span class="v">${U.compact(E.streamSubs())}</span><span class="d">${Object.keys(s.markets).length} país(es)</span></div></div><div class="card"><div class="kpi"><span class="k">Receita / semana</span><span class="v">${last ? UI.money(last.rev) : '—'}</span></div></div><div class="card"><div class="kpi"><span class="k">Catálogo</span><span class="v">${s.catalog.length}</span><span class="d">${s.catalog.filter(x => x.src === 'original').length} originais</span></div></div><div class="card"><div class="kpi"><span class="k">Preço (${D.COUNTRIES[G.country].name})</span><span class="v">${UI.money(E.streamPrice(G.country), { full: false })}</span><span class="d">por mês</span></div></div></div>
    <div class="grid" style="grid-template-columns:1.5fr 1fr"><div class="card"><h3>Assinantes</h3>${U.lineChart([{ name: 'Assinantes', color: 'var(--accent2)', area: true, data: hist.map(x => [x.t, x.subs]) }], { h: 230, fy: v => U.compact(v), fx: t => E.fmtMonth(t), legend: false, xticks: 5 })}</div>
    <div class="card"><h3>⚙️ Estratégia</h3><label class="lb">Preço: <b style="color:var(--text)">${Math.round(s.priceMul * 100)}% do padrão</b></label><input type="range" min=".6" max="1.6" step=".05" value="${s.priceMul}" data-i="stPrice"><div class="tiny muted">Preço alto rende mais por assinante, mas aumenta o cancelamento.</div>
      <label class="row mt"><input type="checkbox" ${s.adTier ? 'checked' : ''} data-i="stAds"> Plano com anúncios (mais barato, receita extra)</label>
      <button class="btn mt" data-a="stMkt">📣 Campanha de marca (${UI.money(E.real(3e6))})</button>
      <h3 class="mt">Cancelamento mensal</h3>${Object.entries(s.markets).map(([c, m]) => `<div class="meter" style="grid-template-columns:110px 1fr 48px"><span>${D.COUNTRIES[c].flag} ${D.COUNTRIES[c].name}</span><div class="bar"><i style="width:${Math.min(100, (m.churn || 0) * 800)}%;background:var(--bad)"></i></div><b>${U.pct(m.churn || 0, 1)}</b></div>`).join('')}</div></div>`;
  } else if (tab === 'top10') {
    const T = s.top10 || E.computeTop10();
    body = `<div class="grid g2">${E.TOP_LISTS.map(([id, name]) => `<div class="card top10"><h3>${name}</h3>${(T[id] || []).map(r => `<div class="it ${r.mine ? 'mine' : ''}"><div class="rk">${r.rank}</div><div><b>${h(r.title)}</b><div class="tiny muted">${h(r.svc)} · ${r.week} sem. no ranking</div></div><div class="right"><b>${U.compact(r.views)}</b><div class="tiny faint">views</div></div></div>`).join('') || '<div class="muted small">Sem dados nesta semana.</div>'}</div>`).join('')}</div>`;
  } else if (tab === 'catalog') {
    body = `<div class="card pad0"><div class="scroll" style="max-height:none"><table class="tb"><tr><th>Título</th><th>Tipo</th><th>Origem</th><th class="num">Apelo</th><th class="num">Views (semana)</th><th class="num">Total</th><th>Licença</th><th>Tendência</th></tr>${s.catalog.slice().sort((a, b) => (b.lastViews || 0) - (a.lastViews || 0)).map(it => `<tr><td><b>${h(it.title)}</b></td><td>${it.kind === 'film' ? 'Filme' : 'Série'}</td><td>${{ original: '<span class="tag acc">Original</span>', own: 'Biblioteca própria', lic: 'Licenciado' }[it.src]}</td><td class="num">${Math.round(it.appeal)}</td><td class="num">${U.compact(it.lastViews || 0)}</td><td class="num">${U.compact(it.total)}</td><td class="small">${it.expires ? 'até ' + E.fmtMonth(it.expires) : 'perpétua'}</td><td>${U.sparkline(it.views.slice(-20), 'var(--accent2)', 90, 24)}</td></tr>`).join('')}</table></div></div>`;
  } else if (tab === 'license') {
    const list = E.licenseOptions().slice(0, 120);
    body = `<div class="card pad0"><div class="scroll" style="max-height:none"><table class="tb"><tr><th>Título</th><th>Tipo</th><th>Ano</th><th>Origem</th><th class="num">Apelo</th><th class="num">Licença 3 anos</th><th></th></tr>${list.map(o => `<tr><td><b>${h(o.title)}</b></td><td>${o.kind === 'film' ? 'Filme' : 'Série'}</td><td>${o.year}</td><td>${E.flagOf(o.origin)}</td><td class="num">${Math.round(o.appeal)}</td><td class="num">${UI.money(o.price)}</td><td><button class="btn sm" data-a="stLic" data-k="${o.key}">Licenciar</button></td></tr>`).join('')}</table></div></div>`;
  } else if (tab === 'world') {
    const P = (lon, lat) => [((lon + 180) / 360 * 1000).toFixed(1), ((90 - lat) / 180 * 500).toFixed(1)];
    const land = D.WORLD_SHAPES.map(poly => `<path class="land" d="${poly.map((pt, i) => (i ? 'L' : 'M') + P(pt[0], pt[1]).join(' ')).join(' ')}Z"/>`).join('');
    const pins = D.COUNTRY_ORDER.map(c => { const [x, y] = P(...CAPITALS[c]); const on = !!s.markets[c]; return `<g class="pin"><title>${D.COUNTRIES[c].name}</title>${on ? `<circle class="halo" cx="${x}" cy="${y}" r="10" fill="var(--accent2)"/>` : ''}<circle cx="${x}" cy="${y}" r="${on ? 7 : 4}" fill="${on ? 'var(--accent2)' : 'var(--faint)'}"/></g>`; }).join('');
    body = `<div class="card map mb"><svg viewBox="0 30 1000 380">${land}${pins}</svg></div><div class="grid g4">${D.COUNTRY_ORDER.map(c => { const m = s.markets[c]; const ok = E.year() >= D.COUNTRIES[c].svod - 1; return `<div class="card"><h3>${D.COUNTRIES[c].flag} ${D.COUNTRIES[c].name}</h3>${m ? `<div class="kpi"><span class="k">Assinantes</span><span class="v">${U.compact(m.subs)}</span><span class="d">mercado: ${U.compact(E.svodMarket(c))}</span></div>` : ok ? `<div class="small muted">Mercado: ${U.compact(E.svodMarket(c))} assinaturas</div><button class="btn sm pri mt" data-a="stExpand" data-c="${c}">Lançar (${UI.money(E.streamLaunchCost(c))})</button>` : `<div class="small muted">Streaming chega em ${D.COUNTRIES[c].svod}.</div>`}</div>`; }).join('')}</div>`;
  } else {
    const comp = E.compStrength(G.country);
    body = `<div class="grid g4">${comp.sort((a, b) => b.subs - a.subs).map(c => `<div class="card"><div class="row"><i style="width:14px;height:40px;border-radius:4px;background:${c.color}"></i><div><b>${h(c.name)}</b><div class="small muted">${U.dec1(c.subs)} mi de assinantes no mundo</div></div></div></div>`).join('')}</div>`;
  }
  return `${UI.head(h(s.name), 'Serviço de streaming por assinatura', '')}<div class="tabs">${tabs.map(([k, n]) => `<button class="${tab === k ? 'on' : ''}" data-a="tab" data-v="${k}">${n}</button>`).join('')}</div>${body}`;
};
UI.A.stFound = () => { const n = (UI.$('#stName').value || G.company.name + '+').trim(); if (E.launchStreaming(n)) { UI.toast(`${n} lançado!`, 'good'); UI.refresh(); } else UI.toast('Caixa insuficiente.', 'bad'); };
UI.I.stPrice = (el, e, type) => { G.stream.priceMul = +el.value; if (type === 'change') { UI.keepScroll = true; UI.renderMain(); } };
UI.I.stAds = el => { G.stream.adTier = el.checked; };
UI.A.stMkt = () => { const c = E.real(3e6); if (G.cash < c) return UI.toast('Caixa insuficiente.', 'bad'); E.ledgerAdd(-c, 'marketing', 'Campanha de marca do streaming'); G.stream.mkt += .25; UI.toast('Campanha no ar!', 'good'); UI.refresh(); };
UI.A.stLic = d => { const o = E.licenseOptions().find(x => x.key === d.k); if (o && E.licenseTitle(o)) { UI.toast(`"${o.title}" entrou no catálogo.`, 'good'); UI.refresh(); } else UI.toast('Caixa insuficiente.', 'bad'); };
UI.A.stExpand = d => { if (E.streamExpand(d.c)) { UI.toast('Lançado!', 'good'); UI.refresh(); } else UI.toast('Caixa insuficiente.', 'bad'); };
