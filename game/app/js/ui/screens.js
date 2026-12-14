/* Magnata — telas: painel, produções, projeto, lançamento, talentos, bilheteria, pedidos, mercado, finanças, prêmios, notícias, ajustes */
'use strict';
const S = UI.S;
const head = (title, lead, actions = '') => `<div class="pagehead"><div><h1>${title}</h1>${lead ? `<div class="lead">${lead}</div>` : ''}</div><div class="row">${actions}</div></div>`;
UI.head = head;

// ---------- painel ----------
S.dash = () => {
  const y = E.year(); const Y = G.years[y] || { rev: 0, cost: 0 };
  const wk = G.history.weekly.slice(-104);
  const active = G.projects.filter(p => ['dev', 'pre', 'shoot', 'post', 'ready', 'release', 'running'].includes(p.phase));
  const ready = G.projects.filter(p => p.phase === 'ready');
  const chart = wk.length > 1 ? U.lineChart([{ name: 'Caixa', color: 'var(--accent)', area: true, data: wk.map(w => [w.t, w.cash]) }], { h: 200, fy: v => UI.money(v), fx: t => E.fmtMonth(t), legend: false, xticks: 5 }) : '<div class="empty-chart">O gráfico aparece após algumas semanas.</div>';
  const chartBO = E.weeklyChart().slice(0, 6);
  return `${head(`Olá, ${h(G.company.name)}`, `${E.fmtDate(G.t)} · ${D.MODES.find(m => m.id === G.mode).name} · ${D.COUNTRIES[G.country].flag} ${D.COUNTRIES[G.country].name}`, `<button class="btn pri" data-a="newProject">＋ Nova produção</button>`)}
  <div class="grid g4">
    <div class="card"><div class="kpi"><span class="k">Caixa</span><span class="v ${G.cash < 0 ? 'bad' : ''}">${UI.money(G.cash)}</span><span class="d">${G.loans.length ? 'Dívida: ' + UI.money(E.debtTotal()) : 'Sem dívidas'}</span></div></div>
    <div class="card"><div class="kpi"><span class="k">Receita ${y}</span><span class="v">${UI.money(Y.rev)}</span><span class="d">Custos: ${UI.money(Y.cost)}</span></div></div>
    <div class="card"><div class="kpi"><span class="k">Reputação</span><span class="v">${Math.round(G.reputation)}</span><div class="bar mt8"><i style="width:${G.reputation}%"></i></div><span class="d">No exterior: ${Math.round(G.repAbroad)}</span></div></div>
    <div class="card"><div class="kpi"><span class="k">Produções ativas</span><span class="v">${active.length}</span><span class="d">${G.stats.films} lançadas · ${G.stats.hits} sucessos · ${G.awards.filter(a => a.won).length} prêmios</span></div></div>
  </div>
  ${ready.length ? `<div class="card glow mt"><h3>🎬 Pronto para lançar</h3><div class="row wrap">${ready.map(p => `<div class="row" style="gap:10px;padding:6px 10px;border-radius:14px;background:var(--glass2)">${UI.poster(p, 'sm')}<div><b>${h(p.title)}</b><div class="tiny muted">${D.F[p.format].name}</div><button class="btn sm pri mt8" data-a="openProject" data-id="${p.id}" data-tab="launch">Lançar</button></div></div>`).join('')}</div></div>` : ''}
  <div class="grid mt" style="grid-template-columns:1.6fr 1fr">
    <div class="card"><h3>💰 Caixa nos últimos 2 anos</h3>${chart}</div>
    <div class="card"><h3>🔔 Decisões <span class="act tag">${G.inbox.length}</span></h3><div style="max-height:300px;overflow:auto">${UI.decisionsHTML(6)}</div></div>
  </div>
  <div class="grid mt" style="grid-template-columns:1fr 1fr 1fr">
    <div class="card"><h3>🎞️ Em andamento <a class="act small" data-a="go" data-s="projects" style="cursor:pointer">ver tudo →</a></h3><div class="list">${active.slice(0, 7).map(p => `<div class="it click" data-a="openProject" data-id="${p.id}">${UI.poster(p, 'sm')}<div class="grow"><b>${h(p.title)}</b><div class="tiny muted">${D.F[p.format].name} · ${D.G[p.genre].name}</div>${p.phase in { dev: 1, pre: 1, shoot: 1, post: 1 } ? `<div class="bar mt8"><i style="width:${Math.round(100 * Math.min(1, p.spent / Math.max(1, p.cost)))}%"></i></div>` : ''}</div>${UI.phaseTag(p)}</div>`).join('') || '<div class="empty">Nenhuma produção. Crie a primeira!</div>'}</div></div>
    <div class="card"><h3>🎟️ Bilheteria da semana</h3><table class="tb">${chartBO.map((r, i) => `<tr class="${r.mine ? 'mine' : ''}"><td class="display" style="font-size:20px;color:var(--faint)">${i + 1}</td><td><b>${h(r.title)}</b><div class="tiny muted">${h(r.studio)}</div></td><td class="num">${UI.money(r.gross)}</td></tr>`).join('') || '<tr><td class="muted">Sem dados.</td></tr>'}</table></div>
    <div class="card"><h3>📰 Manchetes</h3><div style="max-height:330px;overflow:auto">${G.news.slice(0, 10).map(n => `<div class="newsitem" style="grid-template-columns:70px 1fr"><div class="d">${E.fmtDate(n.t).replace(/ \d{4}$/, '')}</div><div class="small">${h(n.text)}${n.outlet ? ` <span class="o">— ${h(n.outlet)}</span>` : ''}</div></div>`).join('')}</div></div>
  </div>`;
};

// ---------- produções ----------
S.projects = (pr) => {
  const view = pr.view || 'kanban'; const f = pr.filter || 'all';
  const cols = [['dev', 'Desenvolvimento'], ['pre', 'Pré-produção'], ['shoot', 'Filmagem'], ['post', 'Pós-produção'], ['ready', 'Pronto'], ['live', 'Lançado / no ar']];
  const list = G.projects.filter(p => f === 'all' || D.F[p.format].kind === f);
  const kan = `<div class="kanban">${cols.map(([id, n]) => { const items = list.filter(p => id === 'live' ? ['release', 'running'].includes(p.phase) : p.phase === id); return `<div class="kcol"><h4>${n}<span>${items.length}</span></h4>${items.map(p => `<div class="kitem" data-a="openProject" data-id="${p.id}">${UI.poster(p, 'sm')}<div class="grow" style="min-width:0"><b style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${h(p.title)}</b><div class="tiny muted">${D.F[p.format].icon} ${D.F[p.format].name}</div>${['dev', 'pre', 'shoot', 'post'].includes(p.phase) ? `<div class="tiny faint">${Math.max(0, Math.ceil(p.weeksLeft))} sem. restantes${p.speed === 'fast' ? ' ⚡' : ''}</div>` : p.release && p.phase === 'release' ? `<div class="tiny faint">estreia ${E.fmtDate(p.release.t)}</div>` : p.bo ? `<div class="tiny good">${UI.money(p.bo.dom)}</div>` : p.ratings && p.ratings.length ? `<div class="tiny good">${U.avg(p.ratings).toFixed(1)} pts</div>` : ''}</div></div>`).join('')}</div>`; }).join('')}</div>`;
  const done = list.filter(p => ['done', 'cancelled'].includes(p.phase));
  const grid = `<div class="pcards">${list.map(p => `<div class="pcard" data-a="openProject" data-id="${p.id}">${UI.poster(p)}<div class="t">${h(p.title)}</div><div class="s">${D.F[p.format].name} · ${p.result ? `<span class="${UI.tone(p.result)}">${h(p.result)}</span>` : E.PHASE_NAMES[p.phase]}</div></div>`).join('')}</div>`;
  return `${head('Produções', `${G.projects.length} projetos · ${done.length} concluídos`, `<div class="seg">${[['all', 'Tudo'], ['film', 'Filmes'], ['series', 'Séries'], ['novela', 'Novelas'], ['show', 'Programas']].map(([k, n]) => `<button class="${f === k ? 'on' : ''}" data-a="tab" data-k="filter" data-v="${k}">${n}</button>`).join('')}</div><div class="seg"><button class="${view === 'kanban' ? 'on' : ''}" data-a="tab" data-k="view" data-v="kanban">Quadro</button><button class="${view === 'grid' ? 'on' : ''}" data-a="tab" data-k="view" data-v="grid">Pôsteres</button><button class="${view === 'table' ? 'on' : ''}" data-a="tab" data-k="view" data-v="table">Tabela</button></div><button class="btn pri" data-a="newProject">＋ Nova</button>`)}
  ${!G.projects.length ? `<div class="hero"><h2>Sua primeira produção</h2><p class="muted">Use o assistente de 12 passos ou descreva o que quer em “Criar só pedindo”.</p><button class="btn pri lg mt" data-a="newProject">Começar</button></div>` : view === 'kanban' ? kan : view === 'grid' ? grid : UI.projTable(list)}
  ${view === 'kanban' && done.length ? `<h3 class="mt mb">Concluídos</h3>${UI.projTable(done)}` : ''}`;
};
UI.projTable = list => `<div class="card pad0"><div class="scroll" style="max-height:none"><table class="tb"><tr><th>Título</th><th>Formato</th><th>Ano</th><th>Fase</th><th class="num">Custo</th><th class="num">Resultado</th><th class="num">Crítica</th><th class="num">Público</th><th>Desfecho</th></tr>${list.map(p => `<tr class="click" data-a="openProject" data-id="${p.id}"><td><b>${h(p.title)}</b></td><td>${D.F[p.format].name}</td><td>${E.year(p.created)}</td><td>${UI.phaseTag(p)}</td><td class="num">${UI.money(p.cost)}</td><td class="num">${p.bo ? UI.money(p.bo.dom + p.bo.intlTotal) : p.ratings && p.ratings.length ? U.avg(p.ratings).toFixed(1) + ' pts' : p.totalViews ? U.compact(p.totalViews) + ' views' : '—'}</td><td class="num">${p.critic || '—'}</td><td class="num">${p.audience || '—'}</td><td>${p.result ? `<span class="tag ${UI.tone(p.result)}">${h(p.result)}</span>` : ''}</td></tr>`).join('')}</table></div></div>`;

// ---------- projeto ----------
UI.A.openProject = d => { UI.proj = { id: d.id, tab: d.tab || 'overview' }; UI.modal(UI.projRender, { cls: 'wide' }); };
UI.A.projTab = d => { UI.proj.tab = d.v; UI.rerender(); };
UI.projRender = () => {
  const p = G.projects.find(x => x.id === UI.proj.id); if (!p) return { title: 'Projeto não encontrado', body: '' };
  const tab = UI.proj.tab; const F = D.F[p.format];
  const tabs = [['overview', 'Visão geral'], ['results', 'Resultados'], ['launch', p.phase === 'ready' ? '🚀 Lançar' : 'Lançamento'], ['money', 'Finanças'], ['awards', 'Prêmios']];
  const pre = `<div style="padding:0 24px"><div class="tabs" style="margin:14px 0 0">${tabs.map(([k, n]) => `<button class="${tab === k ? 'on' : ''}" data-a="projTab" data-v="${k}">${n}</button>`).join('')}</div></div>`;
  let body = '';
  if (tab === 'overview') body = UI.projOverview(p);
  else if (tab === 'results') body = UI.projResults(p);
  else if (tab === 'launch') body = UI.projLaunch(p);
  else if (tab === 'money') body = UI.projMoney(p);
  else body = UI.projAwards(p);
  const actions = [];
  if (['dev', 'pre', 'shoot', 'post'].includes(p.phase) && p.owner === 'own') { actions.push(`<button class="btn" data-a="projSpeed" data-id="${p.id}">${p.speed === 'fast' ? '🐢 Ritmo normal' : '⚡ Acelerar (+25% custo semanal)'}</button>`); actions.push(`<button class="btn danger" data-a="projCancel" data-id="${p.id}">Cancelar projeto</button>`); }
  if (['done'].includes(p.phase) && p.owner === 'own') actions.push(`<button class="btn" data-a="projSequel" data-id="${p.id}">${F.kind === 'film' ? 'Fazer continuação' : 'Nova temporada'}</button>`);
  if (p.phase === 'done' && G.tv && p.owner === 'own' && !Object.values(G.tv.progs).some(x => x.pid === p.id && x.src === 'reprise')) actions.push(`<button class="btn" data-a="projReprise" data-id="${p.id}">🔁 Reprisar na TV</button>`);
  if (p.phase === 'done' && G.stream && p.owner === 'own' && !G.stream.catalog.some(x => x.pid === p.id)) actions.push(`<button class="btn" data-a="projToStream" data-id="${p.id}">▶️ Pôr no catálogo</button>`);
  return { title: h(p.title), sub: `${F.icon} ${F.name} · ${D.G[p.genre].name} · ${UI.phaseTag(p)} ${p.result ? `<span class="tag ${UI.tone(p.result)}">${h(p.result)}</span>` : ''} ${p.soldTo ? '· para ' + h(p.soldTo) : ''}`, icon: UI.poster(p, 'sm'), pre, body, foot: actions.length ? actions.join('') : '' };
};
UI.projOverview = p => {
  const q = p.q || E.previewQuality(p); const ppl = [];
  p.chars.forEach(c => { if (c.actor) ppl.push([c.name + ' (' + E.LEVELS[c.level || 'coadjuvante'].name.toLowerCase() + ')', c.actor]); });
  [['Direção', p.director], ['Roteiro', p.writer], ['Produção', p.producer], ['Música', p.composer], ['Apresentação', p.host]].forEach(([n, id]) => id && ppl.push([n, id]));
  Object.entries(p.crew || {}).forEach(([r, id]) => id && ppl.push([E.ROLE_NAMES[r], id]));
  const ph = p.phases; const loc = D.LOCATIONS.find(l => l.id === p.location);
  const prog = ['dev', 'pre', 'shoot', 'post'].includes(p.phase) ? `<div class="card"><h3>⏱️ Produção</h3><div class="row">${['dev', 'pre', 'shoot', 'post'].map(k => `<div class="grow"><div class="tiny ${p.phase === k ? 'good' : 'muted'}" style="font-weight:800">${E.PHASE_NAMES[k]}</div><div class="bar mt8"><i style="width:${p.phase === k ? Math.round(100 * (1 - p.weeksLeft / Math.max(1, ph[k]))) : ['dev', 'pre', 'shoot', 'post'].indexOf(k) < ['dev', 'pre', 'shoot', 'post'].indexOf(p.phase) ? 100 : 0}%"></i></div><div class="tiny faint">${ph[k]} sem.</div></div>`).join('')}</div><div class="small muted mt8">Gasto até agora: ${UI.money(p.spent)} de ${UI.money(p.cost)}</div></div>` : '';
  return `<div class="grid" style="grid-template-columns:1fr 1.2fr">
    <div class="col">${prog}<div class="card"><h3>📊 Qualidade</h3>${p.q ? '' : '<div class="tiny muted mb">Estimativa — a nota final sai no fim da produção.</div>'}${[['Roteiro', q.script], ['Direção', q.direction], ['Atuação', q.acting], ['Técnica', q.tech], ['Música', q.music], ['Força do elenco', q.starPower]].map(([n, v]) => `<div class="meter"><span>${n}</span><div class="bar"><i style="width:${U.clamp(v, 0, 100)}%"></i></div><b>${v}</b></div>`).join('')}
      <div class="grid g2 mt"><div class="kpi"><span class="k">Artística</span><span class="v">${q.artistic}</span></div><div class="kpi"><span class="k">Entretenimento</span><span class="v">${q.entertainment}</span></div>${p.critic ? `<div class="kpi"><span class="k">Crítica</span><span class="v">${p.critic}</span></div><div class="kpi"><span class="k">Público ${p.cinemaScore ? '(CinemaScore ' + p.cinemaScore + ')' : ''}</span><span class="v">${p.audience}</span></div>` : ''}</div>
      ${p.fate && p.critic ? `<div class="note mt">🎲 Destino: <b>${E.FATES[p.fate].name}</b> — ${E.FATES[p.fate].desc}</div>` : ''}</div>
      ${p.reviews ? `<div class="card"><h3>🗞️ Críticas</h3>${p.reviews.map(r => `<div class="newsitem" style="grid-template-columns:46px 1fr"><div class="display" style="font-size:28px;color:${r.score >= 70 ? 'var(--good)' : r.score >= 50 ? 'var(--warn)' : 'var(--bad)'}">${r.score}</div><div><i class="serif">“${h(r.text)}”</i><div class="tiny muted">${h(r.name)}, ${h(r.outlet)}</div></div></div>`).join('')}</div>` : ''}
    </div>
    <div class="col"><div class="card"><h3>👥 Equipe e elenco</h3><div class="list">${ppl.map(([role, id]) => { const per = E.person(id); return per ? `<div class="it click" data-a="openPerson" data-id="${id}">${UI.avatar(per)}<div class="grow"><b>${h(per.name)}</b><div class="tiny muted">${h(role)}</div></div>${UI.stars(E.fameNow(per))}</div>` : ''; }).join('') || '<div class="muted">—</div>'}</div></div>
      <div class="card"><h3>📝 História</h3><p class="small" style="line-height:1.6">${h(p.synopsis || p.logline || 'Sem sinopse.')}</p><div class="tiny muted">📍 ${loc ? h(loc.name) : '—'} · ${h((D.TECH.find(t => t.id === p.tech) || {}).name || '')} · ${E.FX_MODES.find(f => f.id === p.fx).name}${p.sets.length ? ' · ' + p.sets.length + ' cenários' : ''}</div></div>
      <div class="card"><h3>📒 Diário de produção</h3><div style="max-height:220px;overflow:auto">${(p.log || []).slice().reverse().map(l => `<div class="small" style="padding:4px 0;border-bottom:1px solid var(--line)"><span class="faint">${E.fmtDate(l.t)}</span> — ${h(l.text)}</div>`).join('')}</div></div></div></div>`;
};
UI.projResults = p => {
  let out = '';
  if (p.bo && p.bo.weeks.length) {
    const bo = p.bo; const tk = E.ticketUSD(G.country, E.year(bo.startT));
    out += `<div class="grid g4 mb"><div class="card"><div class="kpi"><span class="k">Abertura</span><span class="v">${UI.money(bo.opening)}</span><span class="d">${U.num(bo.opening / tk)} ingressos · ${U.num(bo.screens)} salas</span></div></div><div class="card"><div class="kpi"><span class="k">Doméstico</span><span class="v">${UI.money(bo.dom)}</span><span class="d">${U.num(bo.dom / tk)} ingressos</span></div></div><div class="card"><div class="kpi"><span class="k">Exterior</span><span class="v">${UI.money(bo.intlTotal)}</span><span class="d">${Object.keys(bo.intl).length} territórios</span></div></div><div class="card"><div class="kpi"><span class="k">Pernas (multiplicador)</span><span class="v">${(bo.dom / Math.max(1, bo.opening)).toFixed(2)}×</span><span class="d">CinemaScore ${p.cinemaScore}</span></div></div></div>
    <div class="grid" style="grid-template-columns:1.6fr 1fr"><div class="card"><h3>Semanas em cartaz</h3>${U.barChart(bo.weeks.map((w, i) => ({ label: 'S' + (i + 1), value: w.gross })), { cumulative: true, breakeven: (p.cost + (p.release.mktSpent || 0)) / .45, fy: v => UI.money(v), barLabel: 'Bilheteria semanal', h: 240 })}<div class="tiny muted">Linha tracejada: ponto de equilíbrio aproximado (custo ÷ 45% de aluguel).</div></div>
    <div class="card"><h3>Fim de semana de estreia</h3>${U.barChart(bo.days.map(d => ({ label: d.d, value: d.v })), { fy: v => UI.money(v), h: 200 })}<h3 class="mt">🌍 Internacional</h3><table class="tb">${Object.entries(bo.intl).sort((a, b) => b[1] - a[1]).map(([t, v]) => { const T = D.TERRITORIES.find(x => x.id === t); const deal = p.intlDeals && p.intlDeals[t]; return `<tr><td>${T ? T.flag + ' ' + T.name : t}</td><td class="tiny muted">${deal ? (deal.type === 'own' ? 'escritório próprio' : deal.dist || '') : ''}</td><td class="num">${UI.money(v)}</td></tr>`; }).join('') || '<tr><td class="muted">Sem lançamento no exterior.</td></tr>'}</table></div></div>`;
    if (p.anc) out += `<div class="card mt"><h3>📀 Janelas (${h(p.anc.label)})</h3><div class="row"><div class="grow"><div class="bar"><i style="width:${Math.round(100 * p.anc.paid / Math.max(1, p.anc.total))}%"></i></div></div><b>${UI.money(p.anc.paid)} / ${UI.money(p.anc.total)}</b></div>${p.anc.merch > 0 ? `<div class="tiny muted mt8">Inclui licenciamento de produtos: ${UI.money(p.anc.merch)}</div>` : ''}</div>`;
  }
  if (p.ratings && p.ratings.length) out += `<div class="card"><h3>📡 Audiência por semana (pontos)</h3>${U.lineChart([{ name: 'Média semanal', color: 'var(--accent2)', area: true, data: p.ratings.map((r, i) => [i + 1, r]) }], { h: 230, fy: v => v.toFixed(1), fx: x => 'S' + Math.round(x), hlines: [{ y: E.slotBenchmark(E.formatToTvType(p.format)), label: 'média da faixa' }] })}<div class="grid g3 mt"><div class="kpi"><span class="k">Média</span><span class="v">${U.avg(p.ratings).toFixed(1)}</span></div><div class="kpi"><span class="k">Pico</span><span class="v">${Math.max(...p.ratings).toFixed(1)}</span></div><div class="kpi"><span class="k">Emissora</span><span class="v" style="font-size:22px">${h(p.extTV ? p.extTV.ch : G.tv ? G.tv.name : '')}</span></div></div></div>`;
  const views = p.views && p.views.length ? p.views : p.extViews;
  if (views && views.length) out += `<div class="card"><h3>▶️ Visualizações semanais</h3>${U.barChart(views.map((v, i) => ({ label: 'S' + (i + 1), value: v })), { cumulative: true, fy: v => U.compact(v), barLabel: 'Visualizações', h: 230 })}</div>`;
  return out || '<div class="empty">Ainda não há resultados. Eles aparecem depois do lançamento.</div>';
};
UI.projMoney = p => {
  const m = p.owner === 'buyer' ? null : p.money;
  if (!m) return `<div class="note">Produção encomendada: os custos e receitas são do comprador. ${p.extMoney ? `Movimentado pelo comprador: ${UI.money(p.extMoney.rev)} de receita.` : ''}</div>`;
  const cats = Object.entries(m.by).sort((a, b) => a[1] - b[1]);
  return `<div class="grid g3 mb"><div class="card"><div class="kpi"><span class="k">Receitas</span><span class="v good">${UI.money(m.rev)}</span></div></div><div class="card"><div class="kpi"><span class="k">Custos</span><span class="v bad">${UI.money(m.cost)}</span></div></div><div class="card"><div class="kpi"><span class="k">Resultado</span><span class="v ${m.rev - m.cost >= 0 ? 'good' : 'bad'}">${UI.money(m.rev - m.cost)}</span></div></div></div>
  <div class="card"><h3>Cascata</h3>${U.waterfall(cats.map(([k, v]) => ({ label: k, value: v })).concat([{ label: 'Resultado', total: true }]), { fy: v => UI.money(v) })}</div>`;
};
UI.projAwards = p => {
  const n = p.noms || []; if (!n.length) return '<div class="empty">Nenhuma indicação ainda.</div>';
  return `<table class="tb"><tr><th>Premiação</th><th>Categoria</th><th>Indicado</th><th>Resultado</th></tr>${n.map(a => `<tr><td>${h(a.award)} ${a.year}</td><td>${h(a.cat)}</td><td>${h(a.person || p.title)}</td><td>${a.won ? '<span class="tag good">🏆 Venceu</span>' : '<span class="tag">Indicado</span>'}</td></tr>`).join('')}</table>`;
};
UI.A.projSpeed = d => { const p = G.projects.find(x => x.id === d.id); E.setSpeed(d.id, p.speed === 'fast' ? 'normal' : 'fast'); UI.rerender(); };
UI.A.projCancel = d => UI.confirm('Cancelar projeto?', 'Você pagará multas de 30% dos cachês restantes (contratos pay-or-play).', () => { E.cancelProject(d.id); UI.closeAll(); UI.refresh(); }, 'Cancelar projeto');
UI.A.projSequel = d => { const nd = E.sequelDraft(d.id); UI.closeAll(); W.open(nd); };
UI.A.projReprise = d => { const p = G.projects.find(x => x.id === d.id); E.tvFromProject(p, { reprise: true }); UI.toast('Reprise adicionada aos programas da emissora. Coloque-a na grade.', 'good'); UI.rerender(); };
UI.A.projToStream = d => { const p = G.projects.find(x => x.id === d.id); E.addLibrary(p); UI.toast('Adicionado ao catálogo.', 'good'); UI.rerender(); };

// ---------- lançamento ----------
UI.launchSt = {};
UI.projLaunch = p => {
  const F = D.F[p.format];
  if (p.phase !== 'ready') {
    if (p.release && p.phase === 'release') return `<div class="note">Estreia marcada para <b>${E.fmtDate(p.release.t)}</b> em lançamento ${E.SIZES.find(s => s.id === p.release.size).name.toLowerCase()}. Marketing: ${UI.money(p.release.mktSpent)}.</div>${UI.trackingHTML(p)}`;
    return `<div class="note">${p.phase === 'running' || p.phase === 'done' ? 'Já lançado' + (p.outlet ? ' (' + ({ cinema: 'cinema', tv: 'TV', streaming: 'streaming', stream: 'streaming', paytv: 'TV paga' }[p.outlet] || p.outlet) + ')' : '') + '.' : 'As opções de lançamento aparecem quando a produção terminar.'}</div>`;
  }
  const L = UI.launchSt[p.id] || (UI.launchSt[p.id] = { outlet: F.kind === 'film' ? 'cinema' : (G.tv && F.outlets.includes('tv') ? 'tv' : G.stream && F.outlets.includes('streaming') ? 'streaming' : 'sell'), weeks: 8, size: 'wide', mkt: { trailer: true, posters: true }, festival: '', slots: [] });
  const outs = [];
  if (F.kind === 'film') outs.push(['cinema', '🎟️ Cinema']);
  if (G.tv && F.outlets.includes('tv')) outs.push(['tv', '📡 ' + G.tv.name]);
  if (G.stream && F.outlets.includes('streaming')) outs.push(['streaming', '▶️ ' + G.stream.name]);
  outs.push(['sell', '🤝 Vender / licenciar']);
  let body = '';
  if (L.outlet === 'cinema') {
    p.release = Object.assign(p.release || {}, { t: G.t + L.weeks, size: L.size, mkt: L.mkt });
    const mk = E.mktAvailable(); const total = U.sum(Object.keys(L.mkt).filter(k => L.mkt[k]), k => E.mktCost(p, k));
    E.weeklyMarketRefresh();
    const weeks = []; for (let k = 2; k <= 26; k++) { const t = G.t + k; const big = G.weeklyMarket.runs.filter(r => r.startW === E.week(t) && E.year(t) === E.year()).sort((a, b) => b.total - a.total)[0]; weeks.push({ k, t, cf: E.compFactor(t), seas: E.seasonality(E.week(t)), big }); }
    body = `<div class="grid" style="grid-template-columns:1.3fr 1fr"><div class="col">
      <div class="card"><h3>📅 Data de estreia: ${E.fmtDate(G.t + L.weeks)}</h3><div class="row wrap" style="gap:4px">${weeks.map(w => { const score = w.cf * w.seas; return `<div data-a="lnSet" data-k="weeks" data-v="${w.k}" class="tooltip" data-tip="${E.fmtDate(w.t)}${w.big ? ' · concorre com ' + h(w.big.title) : ''}" style="cursor:pointer;width:34px;text-align:center;padding:6px 0;border-radius:8px;border:1px solid ${L.weeks === w.k ? 'var(--accent)' : 'var(--line)'};background:hsl(${Math.round(U.clamp((score - .6) / .7, 0, 1) * 120)} 60% 40% / .35)"><div class="tiny">${E.dateOf(w.t).getDate()}/${E.dateOf(w.t).getMonth() + 1}</div></div>`; }).join('')}</div><div class="tiny muted mt8">Verde = semana favorável (temporada + pouca concorrência). Vermelho = concorrência pesada.</div>
        ${weeks.find(w => w.k === L.weeks).big ? `<div class="note warn mt8">Na mesma semana estreia <b>${h(weeks.find(w => w.k === L.weeks).big.title)}</b> (${h(weeks.find(w => w.k === L.weeks).big.studio)}).</div>` : ''}</div>
      <div class="card"><h3>🎬 Tamanho do lançamento</h3><div class="grid g4" style="gap:8px">${E.SIZES.map(s => `<div class="opt ${L.size === s.id ? 'on' : ''}" data-a="lnSet" data-k="size" data-v="${s.id}"><div class="t">${s.name}</div><div class="d">~${U.num(Math.min(E.maxWide(G.country, E.year()) * s.frac, E.maxScreens()))} salas</div></div>`).join('')}</div>
        <div class="tiny muted mt8">Acesso a salas depende da reputação e de acordos com redes (${G.chainDeals.length ? G.chainDeals.join(', ') : 'nenhum'}).</div></div>
      <div class="card"><h3>📣 Marketing <span class="act">${UI.money(total)}</span></h3><div class="grid g3" style="gap:8px">${mk.map(m => `<div class="opt ${L.mkt[m.id] ? 'on' : ''}" data-a="lnMkt" data-v="${m.id}" style="padding:10px"><div class="row between"><b class="small">${m.icon || ''} ${h(m.name)}</b></div><div class="d">${E.mktCost(p, m.id) < 0 ? '+' + UI.money(-E.mktCost(p, m.id)) : UI.money(E.mktCost(p, m.id))} · alcance +${Math.round(m.aw * 100)}</div></div>`).join('')}</div></div>
      ${E.festivalsOpen(p).length ? `<div class="card"><h3>🎪 Festival (estreia mundial)</h3><select class="inp" data-i="lnFest"><option value="">— nenhum —</option>${E.festivalsOpen(p).map(f => `<option value="${f.id}" ${L.festival === f.id ? 'selected' : ''}>${f.name} (${f.prize}) — ${E.fmtDate(E.nextFestivalT(f))}</option>`).join('')}</select><div class="tiny muted mt8">Ser selecionado e premiado aumenta crítica, hype e reputação. Marque a estreia para depois do festival.</div></div>` : ''}
    </div><div class="col">${UI.trackingHTML(p)}<button class="btn pri lg" data-a="lnGo" data-id="${p.id}">🎟️ Confirmar lançamento (${UI.money(total)})</button></div></div>`;
  } else if (L.outlet === 'tv') {
    const type = E.formatToTvType(p.format);
    body = `<div class="note">Escolha onde "${h(p.title)}" entra na grade da ${h(G.tv.name)}. Recomendado: ${{ novela: '21h (seg–sáb)', reality: '22h', telejornal: '20h', auditorio: 'domingo à tarde', talk: '23h', humor: '22h', infantil: 'manhãs', serie: '22h', filme: '21h' }[type] || '21h'}.</div>
      <div class="card mt">${UI.slotPicker(L, type)}</div><button class="btn pri lg mt" data-a="lnGo" data-id="${p.id}">📡 Colocar no ar</button>`;
  } else if (L.outlet === 'streaming') {
    body = `<div class="card"><h3>▶️ Estreia no ${h(G.stream.name)}</h3><p class="muted">Lançamento global em ${Object.keys(G.stream.markets).length} país(es) · ${U.compact(E.streamSubs())} assinantes.</p>${F.kind === 'series' ? `<div class="seg">${E.RELEASE_STYLES.map(r => `<button class="${p.releaseStyle === r.id ? 'on' : ''}" data-a="lnStyle" data-id="${p.id}" data-v="${r.id}">${r.name}</button>`).join('')}</div>` : ''}
      <div class="mt"><label class="lb">Campanha de marketing: <b style="color:var(--text)" id="stMktV">${UI.money(L.smkt || 0)}</b></label><input type="range" min="0" max="${E.real(20e6)}" step="${E.real(250000)}" value="${L.smkt || 0}" data-i="lnSMkt" data-id="${p.id}"></div></div><button class="btn pri lg mt" data-a="lnGo" data-id="${p.id}">▶️ Lançar</button>`;
  } else {
    const buyers = E.buyersFor(p);
    body = `<div class="card pad0"><table class="tb"><tr><th>Comprador</th><th>Tipo</th><th>Relação</th><th class="num">Oferta</th><th></th></tr>${buyers.map(b => `<tr><td><b>${h(b.name)}</b></td><td>${{ tv: 'TV aberta', stream: 'Streaming', paytv: 'TV paga' }[b.type]}</td><td>${Math.round(G.buyersRel[b.name] || 0)}</td><td class="num">${UI.money(E.saleValue(p, b))}</td><td><button class="btn sm pri" data-a="lnSell" data-id="${p.id}" data-b="${h(b.name)}">Vender</button></td></tr>`).join('') || '<tr><td class="muted">Nenhum comprador disponível nesta época.</td></tr>'}</table></div>`;
  }
  return `<div class="seg mb">${outs.map(([k, n]) => `<button class="${L.outlet === k ? 'on' : ''}" data-a="lnSet" data-k="outlet" data-v="${k}">${n}</button>`).join('')}</div>${body}`;
};
UI.trackingHTML = p => {
  if (!p.release) return '';
  const tr = E.trackingFor(p);
  return `<div class="card glow"><h3>📈 Rastreamento (tracking)</h3><div class="meter"><span>Conhecimento</span><div class="bar"><i style="width:${Math.round(tr.aw * 100)}%"></i></div><b>${Math.round(tr.aw * 100)}</b></div><div class="meter"><span>Interesse firme</span><div class="bar"><i style="width:${Math.round(tr.def * 100)}%"></i></div><b>${Math.round(tr.def * 100)}</b></div><div class="meter"><span>1ª escolha</span><div class="bar"><i style="width:${Math.round(tr.first * 100)}%"></i></div><b>${Math.round(tr.first * 100)}</b></div>
    <div class="kpi mt"><span class="k">Projeção de abertura</span><span class="v">${UI.money(tr.lo)} – ${UI.money(tr.hi)}</span><span class="d">${U.num(tr.screens)} salas · sem contar crítica e boca a boca</span></div></div>`;
};
UI.slotPicker = (L, type) => {
  const tv = G.tv;
  return `<div class="tvgrid"><div></div>${E.DAYS.map(([, n]) => `<div class="hd">${n}</div>`).join('')}${D.HOURS.map((hh, i) => `<div class="hh">${String(hh).padStart(2, '0')}h</div>${E.DAYS.map(([dk]) => { const pr = tv.progs[tv.grid[dk][i]]; const sel = L.slots.some(s => s[0] === dk && s[1] === i); const fit = E.slotFit(type, hh); return `<div class="slot ${sel ? 'sel' : ''} ${hh >= 19 && hh <= 22 ? 'prime' : ''}" data-a="lnSlot" data-dk="${dk}" data-i="${i}"><span class="nm">${sel ? '➜ NOVO' : pr ? h(pr.title) : '—'}</span><span class="tiny ${fit >= 1.05 ? 'good' : fit < .8 ? 'bad' : 'faint'}">${fit >= 1.05 ? '●' : fit < .8 ? '○' : '◐'}</span></div>`; }).join('')}`).join('')}</div><div class="tiny muted mt8">● faixa ideal · ◐ aceitável · ○ ruim. Clique para marcar/desmarcar.</div>`;
};
UI.A.lnSet = d => { const p = G.projects.find(x => x.id === UI.proj.id); const L = UI.launchSt[p.id]; L[d.k] = d.k === 'weeks' ? +d.v : d.v; UI.rerender(); };
UI.A.lnMkt = d => { const L = UI.launchSt[UI.proj.id]; L.mkt[d.v] = !L.mkt[d.v]; UI.rerender(); };
UI.I.lnFest = el => { UI.launchSt[UI.proj.id].festival = el.value; };
UI.A.lnSlot = d => { const L = UI.launchSt[UI.proj.id]; const i = L.slots.findIndex(s => s[0] === d.dk && s[1] === +d.i); if (i >= 0) L.slots.splice(i, 1); else L.slots.push([d.dk, +d.i]); UI.rerender(); };
UI.A.lnStyle = d => { const p = G.projects.find(x => x.id === d.id); p.releaseStyle = d.v; UI.rerender(); };
UI.I.lnSMkt = el => { UI.launchSt[el.dataset.id].smkt = +el.value; UI.$('#stMktV').textContent = UI.money(+el.value); };
UI.A.lnSell = d => { const p = G.projects.find(x => x.id === d.id); if (E.launchProject(p, 'sell', { buyer: d.b })) { UI.toast(`Vendido para ${d.b}!`, 'good'); UI.closeAll(); UI.refresh(); } };
UI.A.lnGo = d => {
  const p = G.projects.find(x => x.id === d.id); const L = UI.launchSt[p.id];
  if (L.outlet === 'cinema') {
    const total = U.sum(Object.keys(L.mkt).filter(k => L.mkt[k]), k => E.mktCost(p, k));
    if (total > G.cash && total > 0) {
      const need = total - Math.max(0, G.cash), yr = E.year();
      const dl = ((D.DISTRIBUTORS || {})[G.country] || []).filter(x => x[1] <= yr && (!x[2] || x[2] >= yr));
      const dn = dl.length ? dl[p.id.length % dl.length][0] : 'Distribuidora parceira';
      return UI.confirm('Caixa insuficiente', `A campanha custa ${UI.money(total)} e você tem ${UI.money(Math.max(0, G.cash))}. A <b>${h(dn)}</b> pode financiar o P&A: adianta ${UI.money(need)} agora e recebe ${UI.money(need * 1.25)} em parcelas semanais ao longo de 1 ano.`, () => {
        G.loans.push({ id: U.uid('l'), amount: need, balance: need, rate: .45, weekly: need * .02396, left: 52, t: G.t, bank: dn + ' (P&A)' });
        E._ledger(need, 'empréstimos', `P&A financiado por ${dn} para "${p.title}"`);
        UI.A.lnGo(d);
      }, 'Aceitar financiamento');
    }
    E.launchProject(p, 'cinema', { release: { t: G.t + L.weeks, size: L.size, mkt: Object.assign({}, L.mkt), festival: L.festival || null } });
    UI.toast(`"${p.title}" estreia em ${E.fmtDate(p.release.t)}.`, 'good');
  } else if (L.outlet === 'tv') {
    if (!L.slots.length) return UI.toast('Escolha ao menos um horário na grade.', 'warn');
    E.launchProject(p, 'tv', { slots: L.slots });
  } else if (L.outlet === 'streaming') {
    if ((L.smkt || 0) > G.cash) return UI.toast('Caixa insuficiente para o marketing.', 'bad');
    E.launchProject(p, 'streaming', { mkt: L.smkt || 0 });
  }
  delete UI.launchSt[p.id];
  UI.proj.tab = 'overview'; UI.refresh();
};

// ---------- talentos ----------
UI.talentSt = { role: 'A', q: '', country: '', gender: '', real: '', page: 0 };
S.talent = () => {
  const T = UI.talentSt;
  const list = E.searchPeople({ role: T.role || undefined, q: T.q, country: T.country || undefined, gender: T.gender || undefined, limit: 80, onlyAvailable: false, real: T.real === '1' ? true : undefined, fast: !T.q });
  const counts = UI._counts || (UI._counts = E.countByRole());
  return `${head('Talentos', `${U.num(E.PDB.n + E.PDB.real.length)} profissionais: ${U.num(E.PDB.real.length)} personalidades reais e ${U.num(E.PDB.n)} profissionais gerados com nomes de cada país.`)}
  <div class="row wrap mb">${Object.entries(E.ROLE_NAMES).map(([r, n]) => `<span class="chip click ${T.role === r ? 'on' : ''}" data-a="tlSet" data-k="role" data-v="${r}">${n} <span class="faint">${U.compact(counts[r] || 0)}</span></span>`).join('')}</div>
  <div class="row wrap mb"><input class="inp" style="max-width:300px" placeholder="Buscar nome (ex.: Fernanda Montenegro)" value="${h(T.q)}" data-i="tlQ" id="tlQ"><select class="inp" style="max-width:180px" data-i="tlSel" data-k="country"><option value="">Todos os países</option>${D.COUNTRY_ORDER.map(c => `<option value="${c}" ${T.country === c ? 'selected' : ''}>${D.COUNTRIES[c].flag} ${D.COUNTRIES[c].name}</option>`).join('')}</select><div class="seg"><button class="${!T.gender ? 'on' : ''}" data-a="tlSet" data-k="gender" data-v="">Todos</button><button class="${T.gender === 'f' ? 'on' : ''}" data-a="tlSet" data-k="gender" data-v="f">Mulheres</button><button class="${T.gender === 'm' ? 'on' : ''}" data-a="tlSet" data-k="gender" data-v="m">Homens</button></div><div class="seg"><button class="${!T.real ? 'on' : ''}" data-a="tlSet" data-k="real" data-v="">Todos</button><button class="${T.real === '1' ? 'on' : ''}" data-a="tlSet" data-k="real" data-v="1">Só reais</button></div></div>
  <div class="card pad0"><div class="scroll" style="max-height:none"><table class="tb"><tr><th>Nome</th><th>Idade</th><th>Fama</th><th>Talento (est.)</th><th>Especialidades</th><th>Situação</th><th class="num">Cachê (filme)</th></tr>${list.map(p => { const dead = E.isDead(p); const busy = !dead && !E.isAvailable(p); return `<tr class="click" data-a="openPerson" data-id="${p.id}"><td><div class="row">${UI.avatar(p)}<div><b>${h(p.name)}</b> ${p.real ? '<span class="tag acc">real</span>' : ''}<div class="tiny muted">${UI.flag(p.c)} ${p.roles.split('').map(r => E.ROLE_NAMES[r]).slice(0, 3).join(' · ')}</div></div></div></td><td>${E.age(p)}</td><td>${UI.stars(E.fameNow(p))}</td><td>${UI.stars(E.talentSeen(p))}</td><td class="tiny">${p.genres.slice(0, 3).map(g => E.TAG_NAMES[g] || g).join(', ')}</td><td>${dead ? '<span class="tag">falecido(a)</span>' : busy ? '<span class="tag warn">ocupado(a)</span>' : E.age(p) < 18 && !p.roles.includes('A') ? '<span class="tag">jovem</span>' : '<span class="tag good">disponível</span>'}</td><td class="num">${UI.money(E.fee(p, 'film', T.role || p.roles[0]))}</td></tr>`; }).join('')}</table>${list.length ? '' : '<div class="empty">Ninguém encontrado.</div>'}</div></div>`;
};
UI.A.tlSet = d => { UI.talentSt[d.k] = UI.talentSt[d.k] === d.v && d.k === 'role' ? '' : d.v; UI.refresh(); };
UI.I.tlSel = el => { UI.talentSt[el.dataset.k] = el.value; UI.refresh(); };
UI.I.tlQ = U.debounce(el => { UI.talentSt.q = el.value; UI.renderMain(); const i = UI.$('#tlQ'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 400);
UI.A.openPerson = d => { UI.personId = d.id; UI.modal(UI.personRender, { cls: '' }); };
UI.personRender = () => {
  const p = E.person(UI.personId); if (!p) return { title: '?', body: '' }; const o = E.poGet(p.id); const y = E.year();
  const works = G.projects.filter(x => E.draftPeople(x).includes(p.id));
  const aw = G.awards.filter(a => a.personId === p.id);
  const fames = []; for (let yy = Math.max(p.debut - 2, 1950, y - 30); yy <= y; yy++) fames.push([yy, E.fameNow(p, yy)]);
  return { title: h(p.name), sub: `${UI.flag(p.c)} ${p.real ? 'Personalidade real' : 'Profissional'} · ${E.isDead(p) ? 'falecido(a)' : E.age(p) + ' anos'} · ${p.roles.split('').map(r => E.ROLE_NAMES[r]).join(', ')}`, icon: UI.avatar(p, 'lg'), body: `
    <div class="grid g4"><div class="card"><div class="kpi"><span class="k">Fama</span><span class="v">${E.fameNow(p)}</span>${UI.stars(E.fameNow(p))}</div></div><div class="card"><div class="kpi"><span class="k">Talento ${o.worked ? '' : '(estimado)'}</span><span class="v">${E.talentSeen(p)}</span>${UI.stars(E.talentSeen(p))}</div></div><div class="card"><div class="kpi"><span class="k">Cachê por filme</span><span class="v" style="font-size:26px">${UI.money(E.fee(p, 'film', p.roles[0]))}</span></div></div><div class="card"><div class="kpi"><span class="k">Por episódio / capítulo</span><span class="v" style="font-size:22px">${UI.money(E.fee(p, 'ep', p.roles[0]))}</span><span class="d">${UI.money(E.fee(p, 'chapter', p.roles[0]))} por capítulo</span></div></div></div>
    <div class="grid g2 mt"><div class="card"><h3>Curva de fama</h3>${U.lineChart([{ name: 'Fama', color: 'var(--accent2)', area: true, data: fames }], { h: 180, ymin: 0, ymax: 100, legend: false })}</div><div class="card"><h3>Perfil</h3><div class="small col" style="gap:6px"><div>Especialidades: <b>${p.genres.map(g => E.TAG_NAMES[g] || g).join(', ')}</b></div><div>Estreia: ${p.debut}${p.dy ? ` · falecimento: ${p.dy}` : ''}</div><div>Trabalhos com você: ${o.worked || 0}</div>${o.oscars ? `<div>🏆 Oscars na sua empresa: ${o.oscars}</div>` : ''}${!E.isDead(p) && o.busyUntil > G.t ? `<div class="warn">Ocupado(a) até ${E.fmtDate(o.busyUntil)}</div>` : ''}<div>Química/potencial: ${p.spark > 85 ? '<span class="good">faísca de estrela ✨</span>' : p.spark > 60 ? 'bom' : 'comum'}</div></div></div></div>
    ${works.length ? `<div class="card mt"><h3>Trabalhos na sua empresa</h3>${UI.projTable(works)}</div>` : ''}
    ${aw.length ? `<div class="card mt"><h3>Prêmios</h3>${aw.map(a => `<div class="small">${a.won ? '🏆' : '🎖️'} ${h(a.award)} ${a.year} — ${h(a.cat)} (${h(a.title)})</div>`).join('')}</div>` : ''}` };
};

// ---------- bilheteria ----------
S.boxoffice = () => {
  const rows = E.weeklyChart(); const y = E.year(); E.weeklyMarketRefresh();
  const mine = G.projects.filter(p => p.bo).sort((a, b) => b.bo.dom - a.bo.dom);
  const yearTop = G.weeklyMarket.runs.filter(r => r.startW >= 0 && r.startW <= E.week()).map(r => ({ title: r.title, studio: r.studio, total: U.sum(r.weeks.slice(0, Math.max(0, E.week() - r.startW + 1))) })).concat(G.projects.filter(p => p.bo && E.year(p.bo.startT) === y).map(p => ({ title: p.title, studio: G.company.name, total: p.bo.dom, mine: true }))).sort((a, b) => b.total - a.total).slice(0, 15);
  return `${head('Bilheteria', `Mercado de ${D.COUNTRIES[G.country].name} em ${y}: ~${UI.money(E.boxMarket(G.country, y))} · ${U.num(E.admissions(G.country, y) / 1e6)} milhões de ingressos · ingresso médio ${UI.money(E.ticketUSD(G.country, y), { full: false })} · ${U.num(E.screensTotal(G.country, y))} salas`)}
  <div class="grid g2"><div class="card"><h3>🎟️ Fim de semana — top 12</h3><table class="tb"><tr><th>#</th><th>Título</th><th>Distribuidor</th><th class="num">Semana</th><th class="num">Total</th><th class="num">Sem.</th></tr>${rows.map((r, i) => `<tr class="${r.mine ? 'mine click' : ''}" ${r.mine ? `data-a="openProject" data-id="${r.pid}"` : ''}><td class="display" style="font-size:20px">${i + 1}</td><td><b>${h(r.title)}</b></td><td class="small muted">${h(r.studio)}</td><td class="num">${UI.money(r.gross)}</td><td class="num">${UI.money(r.total)}</td><td class="num">${r.week}</td></tr>`).join('')}</table></div>
  <div class="card"><h3>🏆 Maiores bilheterias de ${y} (até agora)</h3><table class="tb">${yearTop.map((r, i) => `<tr class="${r.mine ? 'mine' : ''}"><td class="display" style="font-size:20px">${i + 1}</td><td><b>${h(r.title)}</b><div class="tiny muted">${h(r.studio)}</div></td><td class="num">${UI.money(r.total)}</td></tr>`).join('')}</table></div></div>
  <div class="card mt"><h3>Seus filmes</h3>${mine.length ? UI.projTable(mine) : '<div class="empty">Você ainda não lançou filmes no cinema.</div>'}</div>
  <div class="card mt"><h3>📈 Mercado de cinema ao longo do tempo</h3>${U.lineChart([{ name: 'Ingressos (mi)', color: 'var(--accent)', area: true, data: D.COUNTRIES[G.country].adm.filter(a => a[0] <= y).map(a => [a[0], a[1]]) }], { h: 200, fy: v => U.num(v), legend: false })}</div>`;
};

// ---------- pedidos (produtora) ----------
S.pitches = () => {
  return `${head('Pedidos de compradores', 'Emissoras, streamings e estúdios encomendam produções. Você produz com o dinheiro deles e recebe uma taxa + bônus por desempenho.')}
  ${G.pitches.length ? `<div class="grid g3">${G.pitches.map(pi => `<div class="card"><div class="row between"><span class="tag ${pi.type === 'tv' ? 'info' : pi.type === 'stream' ? 'acc' : 'warn'}">${{ tv: 'TV aberta', stream: 'Streaming', studio: 'Estúdio' }[pi.type]}</span><span class="tiny faint">até ${E.fmtDate(pi.deadline)}</span></div><h3 class="mt8" style="font-size:18px">${h(pi.buyer)}</h3><p class="small">${h(pi.text)}</p><div class="small muted">${D.F[pi.format].icon} ${D.F[pi.format].name} · ${D.G[pi.genre].name} · orçamento ~${UI.money(pi.budget * (D.F[pi.format].perEp ? D.F[pi.format].eps : 1))}</div><div class="row between mt"><b class="good">Taxa ${Math.round(pi.fee * 100)}%</b><button class="btn sm pri" data-a="takePitch" data-id="${pi.id}">Aceitar e criar</button></div></div>`).join('')}</div>` : '<div class="empty">Nenhum pedido no momento. Avance o tempo — novos pedidos chegam toda semana.</div>'}
  <div class="card mt"><h3>🤝 Relação com compradores</h3><div class="row wrap">${Object.entries(G.buyersRel).sort((a, b) => b[1] - a[1]).map(([n, v]) => `<span class="chip">${h(n)} <b class="${v >= 0 ? 'good' : 'bad'}">${v > 0 ? '+' : ''}${Math.round(v)}</b></span>`).join('') || '<span class="muted">Ainda sem histórico.</span>'}</div></div>`;
};
UI.A.takePitch = d => {
  const pi = E.acceptPitch(d.id); if (!pi) return;
  const dr = E.newDraft(pi.format); dr.genre = pi.genre; dr.tier = pi.tier; dr.budget = pi.budget; dr.pitch = pi; if (pi.slot) dr.novela.slot = pi.slot;
  UI.refresh(); W.open(dr);
};

// ---------- mercado ----------
S.market = (pr) => {
  const tab = pr.tab || 'ip';
  const tabs = [['ip', '📚 Direitos de obras'], ['chains', '🎦 Redes de cinema'], ['intl', '🌍 Escritórios e distribuição'], ['rivals', '🏢 Concorrentes']];
  let body = '';
  if (tab === 'ip') {
    const list = E.IPS.filter(ip => E.year() >= ip.year).sort((a, b) => b.fame - a.fame);
    body = `<div class="card pad0"><div class="scroll" style="max-height:none"><table class="tb"><tr><th>Obra</th><th>Autor</th><th>Tipo</th><th>Gênero</th><th>Fama</th><th>Situação</th><th class="num">Preço (7 anos)</th><th></th></tr>${list.map(ip => { const own = E.ipOwned(ip); const sold = ip.soldTo && E.year() >= ip.soldYear; return `<tr><td><b>${h(ip.title)}</b><div class="tiny muted">${ip.year}${ip.vols > 1 ? ' · ' + ip.vols + ' volumes' : ''}</div></td><td>${h(ip.author)}</td><td>${h(ip.type)}</td><td>${D.G[ip.genre].name}</td><td>${UI.stars(ip.fame)}</td><td>${own ? '<span class="tag good">sua</span>' : sold ? `<span class="tag bad">com ${h(ip.soldTo)}</span>` : '<span class="tag">disponível</span>'}</td><td class="num">${own || sold ? '' : UI.money(E.ipPrice(ip))}</td><td>${own ? `<button class="btn sm pri" data-a="ipCreate" data-id="${ip.id}">Adaptar</button>` : sold ? '' : `<button class="btn sm" data-a="ipBuy" data-id="${ip.id}">Comprar</button>`}</td></tr>`; }).join('')}</table></div></div>`;
  } else if (tab === 'chains') {
    const ch = (D.CHAINS[G.country] || []).filter(c => E.year() >= c[1] && (!c[2] || E.year() <= c[2]));
    body = `<div class="note mb">Acordos com redes aumentam o número de salas que você consegue em lançamentos amplos (hoje: até ${U.num(E.maxScreens())} de ${U.num(E.maxWide(G.country, E.year()))}).</div><div class="grid g3">${ch.map(c => { const on = G.chainDeals.includes(c[0]); return `<div class="card"><h3>🎦 ${h(c[0])}</h3><div class="small muted">Desde ${c[1]}</div><div class="mt">${on ? '<span class="tag good">acordo ativo</span>' : `<button class="btn sm pri" data-a="chainSign" data-v="${h(c[0])}">Fechar acordo (${UI.money(E.chainDealCost())})</button>`}</div></div>`; }).join('') || '<div class="empty">Sem redes nesta época.</div>'}</div>`;
  } else if (tab === 'intl') {
    const od = E.outputDealOffer();
    body = `<div class="grid g2"><div class="card"><h3>🏢 Escritórios no exterior</h3><div class="small muted mb">Com escritório próprio você distribui seus filmes no território e fica com 45% da bilheteria (sem intermediário).</div><table class="tb">${D.TERRITORIES.filter(t => t.id !== G.country && E.boxMarket(t.id, E.year()) > 0).map(t => `<tr><td>${t.flag} ${t.name}</td><td class="num">${UI.money(E.boxMarket(t.id, E.year()))}/ano</td><td>${G.offices[t.id] ? '<span class="tag good">aberto</span>' : `<button class="btn sm" data-a="officeOpen" data-v="${t.id}">Abrir (${UI.money(E.OFFICE_COST(t.id) * 2)})</button>`}</td></tr>`).join('')}</table></div>
      <div class="card"><h3>🤝 Acordo de distribuição (output deal)</h3>${G.outputDeal ? `<div class="note good">Acordo com <b>${h(G.outputDeal.name)}</b> até ${E.fmtDate(G.outputDeal.until)}.</div>` : od ? `<p>${h(od.name)} oferece distribuir todos os seus filmes no exterior por 3 anos, com adiantamento de <b>${UI.money(od.adv)}</b> (fica com 30% do seu aluguel).</p><button class="btn pri" data-a="outputSign">Assinar</button>` : '<div class="muted">Distribuidoras internacionais só oferecem acordos a empresas com reputação 35+.</div>'}
      <h3 class="mt">Reputação no exterior</h3><div class="bar"><i style="width:${G.repAbroad}%"></i></div><div class="tiny muted mt8">${Math.round(G.repAbroad)}/100 — sobe com festivais, sucessos no exterior e escritórios.</div></div></div>`;
  } else {
    const st = D.STUDIOS.filter(s => E.year() >= s.from);
    body = `<div class="grid g4">${st.map(s => `<div class="card"><div class="row"><div class="logo-chip" style="background:${s.color}"><b>${h(U.initials(s.name))}</b></div><div><b>${h(s.name)}</b><div class="tiny muted">${E.flagOf(s.c)} desde ${s.from} · ${s.tier}</div></div></div></div>`).join('')}</div>`;
  }
  return `${head('Mercado', 'Direitos de adaptação, redes de cinema, escritórios internacionais e concorrentes.')}<div class="tabs">${tabs.map(([k, n]) => `<button class="${tab === k ? 'on' : ''}" data-a="tab" data-v="${k}">${n}</button>`).join('')}</div>${body}`;
};
UI.A.ipBuy = d => { if (E.buyIP(d.id)) { UI.toast('Direitos comprados!', 'good'); UI.refresh(); } else UI.toast('Caixa insuficiente.', 'bad'); };
UI.A.ipCreate = d => { const dr = E.newDraft('filme'); dr.origin = { type: 'book', ipId: d.id, parentId: null }; W.open(dr, 1); UI.A.wzIP({ v: d.id }); };
UI.A.chainSign = d => { if (E.signChain(d.v)) { UI.toast('Acordo fechado!', 'good'); UI.refresh(); } else UI.toast('Caixa insuficiente.', 'bad'); };
UI.A.officeOpen = d => { if (E.openOffice(d.v)) { UI.toast('Escritório aberto!', 'good'); UI.refresh(); } else UI.toast('Caixa insuficiente.', 'bad'); };
UI.A.outputSign = () => { if (E.signOutputDeal()) { UI.toast('Acordo assinado!', 'good'); UI.refresh(); } };

// ---------- finanças ----------
S.finance = (pr) => {
  const tab = pr.tab || 'overview'; const y = E.year();
  const years = Object.entries(G.years).sort((a, b) => a[0] - b[0]);
  const wk = G.history.weekly.slice(-156);
  let body = '';
  if (tab === 'overview') {
    const Y = G.years[y] || { rev: 0, cost: 0, byCat: {} };
    const cats = Object.entries(Y.byCat).sort((a, b) => b[1] - a[1]);
    body = `<div class="grid g4 mb"><div class="card"><div class="kpi"><span class="k">Caixa</span><span class="v">${UI.money(G.cash)}</span></div></div><div class="card"><div class="kpi"><span class="k">Valor da empresa (estimado)</span><span class="v">${UI.money(E.valuation())}</span></div></div><div class="card"><div class="kpi"><span class="k">Dívida</span><span class="v">${UI.money(E.debtTotal())}</span><span class="d">Juros hoje: ${(E.interestRate() * 100).toFixed(1)}% a.a.</span></div></div><div class="card"><div class="kpi"><span class="k">Custo fixo semanal</span><span class="v">${UI.money(E.overhead())}</span></div></div></div>
    <div class="grid" style="grid-template-columns:1.5fr 1fr"><div class="card"><h3>Receitas e custos por semana</h3>${U.lineChart([{ name: 'Receitas', color: 'var(--good)', data: wk.map(w => [w.t, w.rev]) }, { name: 'Custos', color: 'var(--bad)', data: wk.map(w => [w.t, w.cost]) }], { h: 230, fy: v => UI.money(v), fx: t => E.fmtMonth(t), xticks: 5 })}</div>
    <div class="card"><h3>${y} por categoria</h3><div style="max-height:260px;overflow:auto"><table class="tb">${cats.map(([k, v]) => `<tr><td>${h(k)}</td><td class="num ${v >= 0 ? 'good' : 'bad'}">${UI.money(v)}</td></tr>`).join('')}</table></div></div></div>
    <div class="card mt"><h3>Demonstrativo anual</h3><div class="scroll"><table class="tb"><tr><th>Ano</th><th class="num">Receita</th><th class="num">Custos</th><th class="num">Impostos</th><th class="num">Lucro</th></tr>${years.slice().reverse().map(([yy, v]) => `<tr><td>${yy}</td><td class="num">${UI.money(v.rev)}</td><td class="num">${UI.money(v.cost)}</td><td class="num">${UI.money(v.tax || 0)}</td><td class="num ${(v.rev - v.cost) >= 0 ? 'good' : 'bad'}">${UI.money(v.rev - v.cost)}</td></tr>`).join('')}</table></div></div>`;
  } else if (tab === 'loans') {
    const lim = E.loanLimit();
    body = `<div class="grid g2"><div class="card"><h3>🏦 Novo empréstimo</h3><div class="small muted">Limite disponível: <b>${UI.money(Math.max(0, lim))}</b> · juros ${(E.interestRate() * 100).toFixed(1)}% a.a.</div><div class="row wrap mt">${[.1, .25, .5, 1].map(f => `<button class="btn" data-a="loanTake" data-v="${f}" ${lim <= 0 ? 'disabled' : ''}>${UI.money(Math.max(0, lim) * f)}</button>`).join('')}</div><div class="seg mt">${[3, 5, 10].map(n => `<button class="${(UI.loanYears || 5) === n ? 'on' : ''}" data-a="loanYears" data-v="${n}">${n} anos</button>`).join('')}</div></div>
    <div class="card"><h3>Empréstimos ativos</h3><table class="tb"><tr><th>Banco</th><th class="num">Saldo</th><th class="num">Parcela/sem.</th><th class="num">Juros</th><th></th></tr>${G.loans.map(l => `<tr><td>${h(l.bank)}</td><td class="num">${UI.money(l.balance)}</td><td class="num">${UI.money(l.weekly)}</td><td class="num">${(l.rate * 100).toFixed(1)}%</td><td><button class="btn sm" data-a="loanPay" data-id="${l.id}">Quitar</button></td></tr>`).join('') || '<tr><td class="muted">Nenhum.</td></tr>'}</table></div></div>`;
  } else if (tab === 'equity') {
    body = `<div class="grid g2"><div class="card"><h3>💼 Investidores</h3><p class="small muted">Venda participação para levantar dinheiro sem dívida. Investidores recebem 25% do lucro proporcional como dividendos. Máximo 49%.</p><div class="kpi"><span class="k">Participação vendida</span><span class="v">${Math.round(G.equity.investors * 100)}%</span></div><div class="row wrap mt">${[.05, .1, .2].map(f => `<button class="btn" data-a="equitySell" data-v="${f}">Vender ${f * 100}% (~${UI.money(E.valuation() * f * .9)})</button>`).join('')}</div></div>
    <div class="card"><h3>📈 Abertura de capital (IPO)</h3>${G.equity.public ? `<div class="kpi"><span class="k">Ação</span><span class="v">${UI.money(G.equity.sharePrice, { full: false })}</span><span class="d">Valor de mercado: ${UI.money(G.equity.sharePrice * G.equity.shares)}</span></div>` : `<p class="small muted">Requisitos: reputação 55+ e valor acima de ${UI.money(E.real(250e6))}. Levanta 20% do valor.</p><button class="btn pri" data-a="ipo" ${E.canIPO() ? '' : 'disabled'}>Abrir capital</button>`}</div></div>`;
  } else {
    body = `<div class="card pad0"><div class="scroll" style="max-height:none"><table class="tb"><tr><th>Data</th><th>Descrição</th><th>Categoria</th><th class="num">Valor</th></tr>${G.ledger.map(l => `<tr><td class="small">${E.fmtDate(l.t)}</td><td>${h(l.desc)}</td><td class="small muted">${h(l.cat)}</td><td class="num ${l.amount >= 0 ? 'good' : 'bad'}">${UI.money(l.amount)}</td></tr>`).join('')}</table></div></div>`;
  }
  return `${head('Finanças', `Valores na moeda de ${D.COUNTRIES[G.country].name} (${D.COUNTRIES[G.country].sym}), corrigidos pelo câmbio e inflação de cada época.`)}<div class="tabs">${[['overview', 'Visão geral'], ['loans', 'Empréstimos'], ['equity', 'Investidores e bolsa'], ['ledger', 'Extrato']].map(([k, n]) => `<button class="${tab === k ? 'on' : ''}" data-a="tab" data-v="${k}">${n}</button>`).join('')}</div>${body}`;
};
UI.A.loanYears = d => { UI.loanYears = +d.v; UI.refresh(); };
UI.A.loanTake = d => { const amt = Math.max(0, E.loanLimit()) * +d.v; if (E.takeLoan(amt, UI.loanYears || 5)) UI.toast('Empréstimo aprovado: ' + UI.money(amt), 'good'); UI.refresh(); };
UI.A.loanPay = d => { if (!E.payLoanEarly(d.id)) UI.toast('Caixa insuficiente para quitar.', 'bad'); UI.refresh(); };
UI.A.equitySell = d => { const v = E.sellEquity(+d.v); if (v) UI.toast('Aporte recebido: ' + UI.money(v), 'good'); else UI.toast('Não é possível vender mais participação.', 'bad'); UI.refresh(); };
UI.A.ipo = () => { const v = E.doIPO(); if (v) UI.toast('IPO concluído! ' + UI.money(v), 'good'); UI.refresh(); };

// ---------- prêmios ----------
S.awards = (pr) => {
  const tab = pr.tab || 'cal'; const cal = E.awardsCalendar().slice(0, 14);
  const won = G.awards.filter(a => a.won);
  const eligible = G.projects.filter(p => p.q && (p.phase === 'running' || p.phase === 'done') && ((p.bo && G.t - p.bo.startT < 52) || (p.airStart && G.t - p.airStart < 52)));
  return `${head('Prêmios e festivais', `${won.length} prêmios · ${G.awards.length} indicações no total`)}
  <div class="tabs">${[['cal', 'Calendário'], ['hist', 'Histórico'], ['camp', 'Campanhas'], ['oscar', 'Oscars reais']].map(([k, n]) => `<button class="${tab === k ? 'on' : ''}" data-a="tab" data-v="${k}">${n}</button>`).join('')}</div>
  ${tab === 'cal' ? `<div class="grid g2">${cal.map(c => `<div class="card" style="padding:14px"><div class="row"><span class="big">${c.kind === 'festival' ? '🎪' : '🏆'}</span><div class="grow"><b>${h(c.name)}</b><div class="tiny muted">${E.fmtDate(c.t)} · prestígio ${'★'.repeat(Math.round(c.prestige / 2))}</div></div><span class="tag">${Math.max(0, c.t - G.t)} sem.</span></div></div>`).join('')}</div>`
  : tab === 'hist' ? (G.awards.length ? `<div class="card pad0"><table class="tb"><tr><th>Ano</th><th>Premiação</th><th>Categoria</th><th>Obra</th><th>Pessoa</th><th></th></tr>${G.awards.map(a => `<tr><td>${a.year}</td><td>${h(a.award)}</td><td>${h(a.cat)}</td><td>${h(a.title)}</td><td>${h(a.person || '—')}</td><td>${a.won ? '<span class="tag good">🏆 venceu</span>' : '<span class="tag">indicado</span>'}</td></tr>`).join('')}</table></div>` : '<div class="empty">Ainda sem indicações.</div>')
  : tab === 'camp' ? `<div class="note mb">Campanhas de prêmios (exibições para votantes, anúncios na imprensa especializada) aumentam a chance de indicação. Valem para obras lançadas nos últimos 12 meses.</div><div class="grid g3">${eligible.map(p => `<div class="card"><div class="row">${UI.poster(p, 'sm')}<div class="grow"><b>${h(p.title)}</b><div class="tiny muted">Crítica ${p.critic || '—'} · campanha ${p.campaign || 0}</div></div></div><button class="btn sm pri mt" data-a="campaign" data-id="${p.id}">Investir ${UI.money(E.campaignCost(p))}</button></div>`).join('') || '<div class="empty">Nenhuma obra elegível agora.</div>'}</div>`
  : `<div class="card pad0"><div class="scroll" style="max-height:none"><table class="tb"><tr><th>Ano do filme</th><th>Melhor Filme (Oscar)</th></tr>${Object.entries(D.OSCAR_WINNERS).filter(([yy]) => +yy < E.year()).reverse().map(([yy, t]) => `<tr><td>${yy}</td><td>${h(t)}</td></tr>`).join('')}</table></div></div>`}`;
};
UI.A.campaign = d => { const p = G.projects.find(x => x.id === d.id); if (E.runCampaign(p)) UI.toast('Campanha em andamento.', 'good'); else UI.toast('Caixa insuficiente.', 'bad'); UI.refresh(); };

// ---------- notícias ----------
S.news = (pr) => {
  const f = pr.f || 'all'; const kinds = [['all', 'Tudo'], ['project', 'Produções'], ['boxoffice', 'Bilheteria'], ['tv', 'TV'], ['stream', 'Streaming'], ['awards', 'Prêmios'], ['deal', 'Negócios'], ['world', 'Mundo'], ['company', 'Empresa']];
  const list = G.news.filter(n => f === 'all' || n.kind === f);
  return `${head('Notícias', 'Imprensa especializada, bastidores e o mundo real ao redor.')}<div class="seg mb">${kinds.map(([k, n]) => `<button class="${f === k ? 'on' : ''}" data-a="tab" data-k="f" data-v="${k}">${n}</button>`).join('')}</div>
  <div class="card">${list.map(n => `<div class="newsitem"><div class="d">${E.fmtDate(n.t)}</div><div><div ${n.pid ? `class="click" data-a="openProject" data-id="${n.pid}" style="cursor:pointer"` : ''}>${h(n.text)}</div>${n.outlet ? `<div class="o">${h(n.outlet)}</div>` : ''}</div></div>`).join('') || '<div class="empty">Sem notícias.</div>'}</div>`;
};

// ---------- ajustes ----------
S.settings = () => `${head('Ajustes', 'Visual, salvamento e dados.')}
  <div class="card glow" style="margin-bottom:16px"><h3>🔄 Atualizações</h3><div class="row between wrap"><div><div>Versão instalada: <b>${h(UI.VERSION)}</b></div><div class="small muted">${UI.Upd.avail ? `<span class="good">Nova versão ${h(UI.Upd.avail.latest)} disponível!</span>` : 'O jogo procura novas versões sempre que é aberto.'}</div></div><button class="btn pri" data-a="updCheck">Procurar atualização</button></div></div>
  <div class="grid g2"><div class="card"><h3>🎨 Tema</h3><div class="row wrap">${D.THEMES.map(t => `<div class="themeopt ${G.settings.theme === t.id ? 'on' : ''}" data-a="setTheme" data-v="${t.id}" style="background:${t.bg};min-width:110px"><div class="row" style="gap:4px"><i style="width:16px;height:16px;border-radius:5px;background:${t.accent}"></i><i style="width:16px;height:16px;border-radius:5px;background:${t.accent2}"></i></div><div class="small" style="color:${t.text};margin-top:6px;font-weight:700">${t.name}</div></div>`).join('')}</div>
    <label class="row mt"><input type="checkbox" ${G.settings.reduceMotion ? 'checked' : ''} data-i="setChk" data-k="reduceMotion"> Reduzir animações</label>
    <label class="row mt8"><input type="checkbox" ${G.settings.pauseOnDecision !== false ? 'checked' : ''} data-i="setChk" data-k="pauseOnDecision"> Pausar ao surgir decisão (no modo Tocar)</label>
    <label class="row mt8"><input type="checkbox" ${G.settings.autosave ? 'checked' : ''} data-i="setChk" data-k="autosave"> Salvamento automático a cada 3 meses</label></div>
  <div class="card"><h3>💾 Jogo</h3><div class="col"><button class="btn" data-a="quickSave">Salvar agora</button><button class="btn" data-a="saveAs">Salvar como…</button><button class="btn" data-a="exportSave">Exportar arquivo (.magnata)</button><button class="btn" data-a="renameCo">Renomear empresa</button><button class="btn danger" data-a="toMenuAsk">Voltar ao menu inicial</button></div>
    <div class="tiny muted mt">Empresa fundada em ${E.year(E.tOf(G.startYear, 0))}. Jogos salvos ficam na pasta do aplicativo no seu computador.</div></div></div>
  <div class="card mt"><h3>ℹ️ Sobre</h3><p class="small muted">Magnata — simulação de cinema, TV e streaming de 1950 a 2026. Dados reais de filmes, novelas, programas, emissoras, streamings, premiações e profissionais, para uso pessoal. Valores aproximados para fins de jogo.</p></div>`;
UI.A.setTheme = d => { G.settings.theme = d.v; UI.renderShell(); };
UI.I.setChk = el => { G.settings[el.dataset.k] = el.checked; if (el.dataset.k === 'reduceMotion') document.body.classList.toggle('reduce', el.checked); };
UI.A.saveAs = () => { G.slot = null; UI.A.quickSave(); };
UI.A.exportSave = () => { const blob = new Blob([E.snapshot()], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = U.slug(G.company.name) + '-' + E.year() + '.magnata'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
UI.A.renameCo = () => UI.prompt('Renomear empresa', 'Novo nome', G.company.name, v => { if (v.trim()) G.company.name = v.trim(); });
UI.A.toMenuAsk = () => UI.confirm('Voltar ao menu?', 'O progresso não salvo será perdido.', () => UI.A.toMenu(), 'Voltar');
