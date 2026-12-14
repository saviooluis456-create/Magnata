/* Magnata — assistente de criação (12 passos), "Criar só pedindo", seletor e negociação de talentos */
'use strict';
const W = UI.Wizard = {
  d: null, step: 0,
  STEPS: ['Formato', 'Gênero e origem', 'História', 'Elenco', 'Direção e roteiro', 'Equipe técnica', 'Orçamento', 'Locações', 'Tecnologia e efeitos', 'Cenários', 'Distribuição', 'Revisão'],
  open(d, step = 0) { W.d = d || E.newDraft(G.mode === 'author' ? 'novela' : 'filme'); W.d.negotiated = W.d.negotiated || {}; W.step = step; UI.modal(W.render, { cls: 'wide', sticky: true }); },
  set(k, v) { W.d[k] = v; UI.rerender(); },
  fmt() { return D.F[W.d.format]; },
  render() {
    const d = W.d; const s = W.step;
    const steps = `<div class="steps">${W.STEPS.map((n, i) => `<div class="step ${i === s ? 'on' : i < s ? 'done' : ''}" data-a="wzStep" data-v="${i}"><span class="n">${i < s ? '✓' : i + 1}</span>${n}</div>`).join('')}</div>`;
    const body = `<div class="grid" style="grid-template-columns:minmax(0,1fr) 300px;gap:22px;align-items:start"><div>${W['s' + s]()}</div><div class="costbox">${W.side()}</div></div>`;
    const foot = `<button class="btn ghost" data-a="wzCancel">Descartar</button><div class="grow"></div>${s > 0 ? '<button class="btn" data-a="wzPrev">← Voltar</button>' : ''}${s < 11 ? '<button class="btn pri" data-a="wzNext">Próximo →</button>' : `<button class="btn pri lg" data-a="wzGo">🎬 ${G.mode === 'author' ? 'Enviar à emissora' : 'Aprovar e produzir'}</button>`}`;
    return { title: d.title ? h(d.title) : 'Nova produção', sub: `${W.fmt().icon} ${W.fmt().name} · ${D.G[d.genre].name}${d.pitch ? ` · Encomenda de ${h(d.pitch.buyer)}` : ''}`, icon: `<button class="btn sm" data-a="wzAsk" title="Criar só pedindo">✨ Criar só pedindo</button>`, pre: steps, body, foot };
  },
  side() {
    const d = W.d; const c = E.draftCost(d); const q = E.previewQuality(d); const ph = E.phaseWeeks(d);
    const total = ph.dev + ph.pre + ph.shoot + ph.post;
    const author = G.mode === 'author';
    return `<div class="card glow"><div class="row" style="align-items:flex-start">${UI.poster(Object.assign({ id: d.id }, d), 'sm')}<div class="grow"><div class="kpi"><span class="k">${author ? 'Orçamento da emissora' : 'Custo total'}</span><span class="v">${UI.money(c.total)}</span><span class="d">${E.units(d) > 1 ? `${UI.money(c.perUnit)} por ${d.format === 'novela' ? 'capítulo' : 'episódio'}` : ''}</span></div></div></div>
      ${!author && c.total > G.cash ? `<div class="note bad mt8">Caixa insuficiente (${UI.money(G.cash)}). Pegue um empréstimo em Finanças.</div>` : ''}
      ${c.rebate > 0 ? `<div class="tiny good mt8">Incentivo fiscal estimado: ${UI.money(c.rebate)} (recebido 1 ano após a entrega)</div>` : ''}
      <div class="mt"><div class="meter"><span>Roteiro</span><div class="bar"><i style="width:${q.script}%"></i></div><b>${q.script}</b></div><div class="meter"><span>Direção</span><div class="bar"><i style="width:${q.direction}%"></i></div><b>${q.direction}</b></div><div class="meter"><span>Atuação</span><div class="bar"><i style="width:${q.acting}%"></i></div><b>${q.acting}</b></div><div class="meter"><span>Técnica</span><div class="bar"><i style="width:${q.tech}%"></i></div><b>${q.tech}</b></div><div class="meter"><span>Força do elenco</span><div class="bar"><i style="width:${q.starPower}%"></i></div><b>${q.starPower}</b></div></div>
      <div class="grid g2 mt8"><div class="kpi"><span class="k">Qualidade artística</span><span class="v">${q.artistic}</span></div><div class="kpi"><span class="k">Entretenimento</span><span class="v">${q.entertainment}</span></div></div>
      <div class="tiny muted mt8">Estimativa sem a sorte do set. Prazo: ~${total} semanas (${ph.dev} desenv. · ${ph.pre} pré · ${ph.shoot} filmagem · ${ph.post} pós)</div></div>`;
  },
  // 1 — formato
  s0() {
    const d = W.d; const y = E.year();
    const allowed = f => G.mode === 'author' ? ['novela', 'serie', 'minisserie'].includes(f.id) : G.mode === 'tv' ? f.id !== 'filme' || true : true;
    return `<h3 class="mb">Que tipo de produção?</h3><div class="grid g4" style="gap:12px">${D.FORMATS.map(f => {
      const tvOnly = f.outlets.every(o => o === 'tv'); const dis = !allowed(f) || (tvOnly && !E.hasTV(G.country, y)) || (f.kind !== 'film' && !E.hasTV(G.country, y) && y < 2007);
      return `<div class="opt ${d.format === f.id ? 'on' : ''} ${dis ? 'dis' : ''}" data-a="wzFormat" data-v="${f.id}"><div class="ic">${f.icon}</div><div class="t">${f.name}</div><div class="d">${f.kind === 'film' ? f.runtime + ' min' : f.eps + (f.kind === 'novela' ? ' capítulos' : ' episódios') + ' · ' + f.runtime + ' min'}<br>${f.outlets.map(o => ({ cinema: 'Cinema', tv: 'TV aberta', streaming: 'Streaming', paytv: 'TV paga' })[o]).join(' · ')}</div></div>`;
    }).join('')}</div>`;
  },
  // 2 — gênero e origem
  s1() {
    const d = W.d; const y = E.year();
    const origins = E.ORIGINS.filter(o => G.mode !== 'author' || ['original', 'true'].includes(o.id));
    let originExtra = '';
    if (d.origin.type === 'book') {
      const owned = E.IPS.filter(ip => E.ipOwned(ip)); const avail = E.IPS.filter(ip => E.ipAvailable(ip)).sort((a, b) => b.fame - a.fame).slice(0, 60);
      originExtra = `<div class="card mt"><h3>Obra adaptada</h3>${owned.length ? `<div class="row wrap">${owned.map(ip => `<span class="chip click ${d.origin.ipId === ip.id ? 'on' : ''}" data-a="wzIP" data-v="${ip.id}">${h(ip.title)} · ${h(ip.author)}</span>`).join('')}</div>` : '<div class="muted small">Você ainda não tem direitos. Compre abaixo:</div>'}
        <div class="scroll mt8" style="max-height:260px"><table class="tb"><tr><th>Obra</th><th>Autor</th><th>Ano</th><th>Fama</th><th class="num">Direitos (7 anos)</th><th></th></tr>${avail.filter(ip => !E.ipOwned(ip)).map(ip => `<tr><td><b>${h(ip.title)}</b><div class="tiny muted">${h(ip.type)} · ${D.G[ip.genre].name}</div></td><td>${h(ip.author)}</td><td>${ip.year}</td><td>${UI.stars(ip.fame)}</td><td class="num">${UI.money(E.ipPrice(ip))}</td><td><button class="btn sm" data-a="wzBuyIP" data-v="${ip.id}">Comprar</button></td></tr>`).join('')}</table></div></div>`;
    }
    if (['sequel', 'spinoff', 'revival'].includes(d.origin.type)) {
      const mine = G.projects.filter(p => ['done', 'running'].includes(p.phase) && p.owner === 'own');
      originExtra = `<div class="card mt"><h3>Obra de origem</h3>${mine.length ? `<div class="row wrap">${mine.map(p => `<span class="chip click ${d.origin.parentId === p.id ? 'on' : ''}" data-a="wzParent" data-v="${p.id}">${h(p.title)} (${p.result || '—'})</span>`).join('')}</div>` : '<div class="muted">Você ainda não tem obras lançadas.</div>'}</div>`;
    }
    return `<h3 class="mb">Gênero</h3><div class="grid g5" style="gap:10px">${D.GENRES.map(g => { const pop = E.genrePop(g.id, y); return `<div class="opt ${d.genre === g.id ? 'on' : ''}" data-a="wzSet" data-k="genre" data-v="${g.id}" style="padding:12px"><div class="row between"><b>${g.name}</b><span class="tag ${pop > 1.15 ? 'good' : pop < .9 ? 'bad' : ''}">${pop > 1.15 ? 'em alta' : pop < .9 ? 'em baixa' : 'estável'}</span></div><div class="d">Custo ×${g.cost} · Exterior ×${g.intl}</div><div style="height:4px;border-radius:4px;margin-top:8px;background:linear-gradient(90deg,${g.pal.join(',')})"></div></div>`; }).join('')}</div>
      <h3 class="mb mt">Origem</h3><div class="grid g4" style="gap:10px">${origins.map(o => `<div class="opt ${d.origin.type === o.id ? 'on' : ''}" data-a="wzOrigin" data-v="${o.id}"><div class="t">${o.name}</div><div class="d">${o.desc}</div></div>`).join('')}</div>${originExtra}
      ${G.mode === 'heroes' ? W.heroesBlock() : ''}`;
  },
  heroesBlock() {
    const d = W.d; const list = E.heroesAvailable();
    return `<h3 class="mb mt">🦸 Heróis e vilões (${G.heroes.uni})</h3><div class="row wrap" style="gap:6px">${list.map(hh => { const c = G.heroes.chars[hh.name] || {}; const on = d.heroes.includes(hh.name); return `<span class="chip click ${on ? 'on' : ''} ${c.licensed ? 'faint' : ''}" data-a="${c.licensed ? '' : 'wzHero'}" data-v="${h(hh.name)}" title="${c.licensed ? 'Licenciado para ' + h(c.licensed) : ''}">${hh.type === 'vilão' ? '😈' : '🦸'} ${h(hh.name)} <span class="faint">${Math.round(E.heroFame(hh))}</span>${c.licensed ? ' 🔒' : ''}</span>`; }).join('')}</div>
      <div class="tiny muted mt8">Mais personagens = mais custo de CGI e mais público. 4+ personagens viram um filme-evento (crossover).</div>
      <div class="row wrap mt8">${E.ARCS.filter(a => a.uni === G.heroes.uni).map(a => `<span class="chip click" data-a="wzArc" data-v="${a.id}">📖 ${h(a.name)} (${a.year})</span>`).join('')}</div>`;
  },
  // 3 — história
  s2() {
    const d = W.d; const an = E.analyzeText([d.synopsis, d.script].join('\n'), d.genre, d.format);
    return `<div class="grid g2"><div class="field"><label class="lb">Título</label><input class="inp" data-i="wzText" data-k="title" value="${h(d.title)}" placeholder="Deixe em branco para um título automático"></div><div class="field"><label class="lb">Logline (uma frase)</label><input class="inp" data-i="wzText" data-k="logline" value="${h(d.logline)}" placeholder="Uma mulher descobre..."></div></div>
      <div class="field"><label class="lb">Sinopse — personagens com nome próprio são detectados automaticamente</label><textarea class="inp" data-i="wzText" data-k="synopsis" style="min-height:150px" placeholder="Escreva a história: quem são os personagens, o que querem, o conflito e a reviravolta.">${h(d.synopsis)}</textarea></div>
      <div class="field"><label class="lb">Roteiro / capítulos (opcional — quanto mais detalhado, melhor a leitura)</label><textarea class="inp" data-i="wzText" data-k="script" style="min-height:120px" placeholder="Cena 1. INT. CASA — NOITE...">${h(d.script)}</textarea></div>
      <div class="card" id="wzAnalysis">${W.analysisHTML(an)}</div>`;
  },
  analysisHTML(an) {
    return `<h3>🧠 Leitura do texto <span class="act tag ${an.score >= 70 ? 'good' : an.score < 45 ? 'bad' : 'warn'}">nota ${an.score}</span></h3><div class="col small">${an.notes.map(n => `<div>• ${h(n)}</div>`).join('')}</div>
      ${an.names.length ? `<div class="row wrap mt8">${an.names.map(n => `<span class="chip">${n.g === 'f' ? '♀' : '♂'} ${h(n.name)} <span class="faint">${n.mentions}×</span></span>`).join('')}<button class="btn sm pri" data-a="wzMakeChars">Criar personagens a partir do texto</button></div>` : ''}`;
  },
  // 4 — elenco
  s3() {
    const d = W.d;
    if (['telejornal', 'auditorio', 'talk'].includes(d.format)) return `<h3 class="mb">Apresentação</h3>${W.slot('host', 'H', 'Apresentador(a)')}<div class="muted small mt">Programas de estúdio não têm elenco fixo de personagens.</div>`;
    return `<div class="row between mb"><h3>Personagens e elenco</h3><div class="row"><button class="btn sm" data-a="wzAddChar">＋ Personagem</button><button class="btn sm" data-a="wzAutoCast">✨ Escalar automaticamente</button></div></div>
      ${d.chars.length ? '' : '<div class="empty">Adicione personagens (ou crie a partir da sinopse no passo História).</div>'}
      <div class="col">${d.chars.map((c, i) => { const p = E.person(c.actor); const fee = (E.draftFees(d).lines.find(l => l.id === c.actor && l.role === 'A') || {}).total;
        return `<div class="card" style="padding:12px"><div class="row"><input class="inp" style="max-width:220px" data-i="wzChar" data-idx="${i}" data-k="name" value="${h(c.name)}"><div class="seg">${Object.entries(E.LEVELS).map(([k, l]) => `<button class="${(c.level || 'coadjuvante') === k ? 'on' : ''}" data-a="wzCharLvl" data-idx="${i}" data-v="${k}">${l.name}</button>`).join('')}</div><div class="seg"><button class="${c.g !== 'm' ? 'on' : ''}" data-a="wzCharG" data-idx="${i}" data-v="f">♀</button><button class="${c.g === 'm' ? 'on' : ''}" data-a="wzCharG" data-idx="${i}" data-v="m">♂</button></div><div class="grow"></div>
          ${p ? `${UI.avatar(p)}<div><b>${h(p.name)}</b><div class="tiny muted">${UI.flag(p.c)} ${E.age(p)} anos · ${UI.stars(E.fameNow(p))} · ${UI.money(fee || 0)}</div></div><button class="btn sm" data-a="wzPick" data-role="A" data-idx="${i}">Trocar</button>` : `<button class="btn sm pri" data-a="wzPick" data-role="A" data-idx="${i}">Escolher ator/atriz</button>`}
          <button class="btn sm ghost" data-a="wzDelChar" data-idx="${i}">✕</button></div></div>`; }).join('')}</div>`;
  },
  slot(key, role, label, crew) {
    const d = W.d; const id = crew ? d.crew[key] : d[key]; const p = E.person(id);
    const fee = p ? (E.draftFees(d).lines.find(l => l.id === id) || {}).total : 0;
    return `<div class="card" style="padding:12px"><div class="row"><div style="width:180px"><b>${label}</b><div class="tiny muted">${E.ROLE_NAMES[role]}</div></div><div class="grow"></div>${p ? `${UI.avatar(p)}<div class="grow"><b>${h(p.name)}</b> ${p.real ? '<span class="tag acc">real</span>' : ''}<div class="tiny muted">${UI.flag(p.c)} ${E.age(p)} anos · fama ${UI.stars(E.fameNow(p))} · talento ${UI.stars(E.talentSeen(p))} · ${UI.money(fee)}</div></div><button class="btn sm" data-a="wzPick" data-role="${role}" data-key="${key}" data-crew="${crew ? 1 : ''}">Trocar</button><button class="btn sm ghost" data-a="wzClear" data-key="${key}" data-crew="${crew ? 1 : ''}">✕</button>` : `<button class="btn sm pri" data-a="wzPick" data-role="${role}" data-key="${key}" data-crew="${crew ? 1 : ''}">Escolher</button>`}</div></div>`;
  },
  // 5 — direção
  s4() {
    const d = W.d; const nov = d.format === 'novela';
    return `<h3 class="mb">Direção, roteiro e produção</h3><div class="col">${W.slot('director', 'D', 'Direção')}${G.mode === 'author' ? `<div class="card" style="padding:12px"><b>Autoria:</b> você (${h(E.person('c_me').name)})</div>` : W.slot('writer', nov ? 'N' : 'W', nov ? 'Autor(a) da novela' : 'Roteiro')}${W.slot('producer', 'P', 'Produção executiva')}${W.slot('composer', 'C', 'Trilha sonora')}${['auditorio', 'talk', 'telejornal', 'reality', 'infantil', 'humor'].includes(d.format) ? W.slot('host', 'H', 'Apresentação') : ''}</div>
      <div class="note mt">Diretor que também escreve dá um pequeno bônus de visão autoral. Talentos famosos podem recusar se a sua reputação for baixa.</div>`;
  },
  // 6 — equipe técnica
  s5() { return `<h3 class="mb">Equipe técnica</h3><div class="col">${[['F', 'Fotografia'], ['E', 'Montagem'], ['R', 'Direção de arte'], ['O', 'Figurino'], ['V', 'Efeitos visuais']].map(([r, n]) => W.slot(r, r, n, true)).join('')}</div>`; },
  // 7 — orçamento
  s6() {
    const d = W.d; const F = W.fmt(); const c = E.draftCost(d); const [lo, hi] = E.tierRange(d.tier, d.format);
    return `<h3 class="mb">Faixa de orçamento</h3><div class="grid g5" style="gap:10px">${D.TIERS.map(t => { const [a, b] = E.tierRange(t.id, d.format); return `<div class="opt ${d.tier === t.id ? 'on' : ''}" data-a="wzTier" data-v="${t.id}"><div class="t">${t.name}</div><div class="d">${UI.money(a)} – ${UI.money(b)}${F.perEp ? ' / ep.' : ''}</div></div>`; }).join('')}</div>
      <div class="card mt"><label class="lb">${F.perEp ? 'Orçamento por ' + (d.format === 'novela' ? 'capítulo' : 'episódio') : 'Orçamento de produção'} (abaixo da linha): <b style="color:var(--text)">${UI.money(d.budget)}</b></label><input type="range" min="${lo}" max="${hi}" step="${(hi - lo) / 100}" value="${d.budget}" data-i="wzNum" data-k="budget">
        ${F.kind !== 'film' ? `<div class="grid g2 mt"><div><label class="lb">${d.format === 'novela' ? 'Capítulos' : 'Episódios'}: <b style="color:var(--text)">${d.eps}</b></label><input type="range" min="${d.format === 'novela' ? 60 : F.kind === 'show' ? 10 : 3}" max="${d.format === 'novela' ? 240 : F.kind === 'show' ? 300 : 24}" value="${d.eps}" data-i="wzNum" data-k="eps"></div><div><label class="lb">Duração: <b style="color:var(--text)">${d.runtime} min</b></label><input type="range" min="20" max="${F.kind === 'show' ? 180 : 70}" value="${d.runtime}" data-i="wzNum" data-k="runtime"></div></div>` : `<div class="mt"><label class="lb">Duração: <b style="color:var(--text)">${d.runtime} min</b></label><input type="range" min="75" max="200" value="${d.runtime}" data-i="wzNum" data-k="runtime"></div>`}</div>
      <div class="grid g2 mt"><div class="card"><h3>Departamentos</h3>${[['art', 'Arte e cenografia'], ['costume', 'Figurino e maquiagem'], ['camera', 'Fotografia e câmera'], ['vfx', 'Efeitos visuais']].map(([k, n]) => `<div class="meter" style="grid-template-columns:150px 1fr 44px"><span>${n}</span><input type="range" min=".5" max="2" step=".1" value="${d.dept[k]}" data-i="wzDept" data-k="${k}"><b>×${d.dept[k]}</b></div>`).join('')}</div>
        <div class="card"><h3>Para onde vai o dinheiro</h3><div class="row">${U.donut(c.dept.map((x, i) => ({ label: x.name, value: x.value, color: `hsl(${250 + i * 38} 70% ${55 + (i % 2) * 10}%)` })), 130)}<div class="col tiny" style="gap:3px">${c.dept.map((x, i) => `<div class="row" style="gap:6px"><i style="width:8px;height:8px;border-radius:2px;background:hsl(${250 + i * 38} 70% ${55 + (i % 2) * 10}%)"></i>${x.name}: <b>${UI.money(x.value)}</b></div>`).join('')}</div></div></div></div>`;
  },
  // 8 — locações
  s7() {
    const d = W.d; const locs = E.locationsAvailable(); const byC = {};
    locs.forEach(l => (byC[l.country] = byC[l.country] || []).push(l));
    const cur = D.LOCATIONS.find(l => l.id === d.location);
    const opts = sel => Object.entries(byC).sort((a, b) => (a[0] === G.country ? -1 : b[0] === G.country ? 1 : 0)).map(([c, ls]) => `<optgroup label="${E.flagOf(c)} ${c}">${ls.map(l => `<option value="${l.id}" ${sel === l.id ? 'selected' : ''}>${l.name} — custo ×${l.cost} · valor ${l.value}${l.inc ? ' · incentivo ' + Math.round(l.inc * 100) + '%' : ''}</option>`).join('')}</optgroup>`).join('');
    return `<h3 class="mb">Locações</h3><div class="grid g2"><div class="field"><label class="lb">Locação principal</label><select class="inp" data-i="wzSel" data-k="location">${opts(d.location)}</select></div><div class="field"><label class="lb">Locação secundária (opcional)</label><select class="inp" data-i="wzSel" data-k="location2"><option value="">— nenhuma —</option>${opts(d.location2)}</select></div></div>
      ${cur ? `<div class="card"><div class="row"><span class="big">${D.LOC_TYPES[cur.type] || ''}</span><div class="grow"><b>${h(cur.name)}</b><div class="small muted">Custo ×${cur.cost} · Valor de produção ${cur.value}/100 · Incentivo fiscal ${Math.round(cur.inc * 100)}%</div></div></div></div>` : ''}
      <div class="card mt map">${W.mapSVG(d.location)}</div>`;
  },
  mapSVG(selId) {
    const P = (lon, lat) => [((lon + 180) / 360 * 1000).toFixed(1), ((90 - lat) / 180 * 500).toFixed(1)];
    const land = D.WORLD_SHAPES.map(poly => `<path class="land" d="${poly.map((pt, i) => (i ? 'L' : 'M') + P(pt[0], pt[1]).join(' ')).join(' ')}Z"/>`).join('');
    const pins = E.locationsAvailable().map(l => { const [x, y] = P(l.lon, l.lat); const on = l.id === selId; return `<g class="pin" data-a="wzLoc" data-v="${l.id}"><title>${h(l.name)}</title>${on ? `<circle class="halo" cx="${x}" cy="${y}" r="8" fill="var(--accent2)"/>` : ''}<circle cx="${x}" cy="${y}" r="${on ? 5 : 2.6}" fill="${on ? 'var(--accent2)' : 'var(--accent)'}" opacity="${on ? 1 : .75}"/></g>`; }).join('');
    return `<svg viewBox="0 30 1000 380">${land}${pins}</svg>`;
  },
  // 9 — tecnologia
  s8() {
    const d = W.d; const techs = E.techAvailable();
    return `<h3 class="mb">Tecnologia de captação</h3><div class="grid g3" style="gap:10px">${techs.map(t => `<div class="opt ${d.tech === t.id ? 'on' : ''}" data-a="wzSet" data-k="tech" data-v="${t.id}"><div class="t">${h(t.name)}</div><div class="d">${h(t.desc || '')}<br>Qualidade ×${t.q} · Custo ×${t.cost}${t.hype ? ' · hype +' + t.hype : ''}</div></div>`).join('')}</div>
      <h3 class="mb mt">Efeitos</h3><div class="grid g3" style="gap:10px">${E.FX_MODES.map(f => `<div class="opt ${d.fx === f.id ? 'on' : ''}" data-a="wzSet" data-k="fx" data-v="${f.id}"><div class="t">${f.name}</div><div class="d">${f.desc}${f.id === 'cgi' && E.year() < 1993 ? '<br><span class="warn">CGI ainda é primitivo nesta época.</span>' : ''}</div></div>`).join('')}</div>
      <h3 class="mb mt">Música</h3><div class="grid g3" style="gap:10px">${E.MUSIC.map(m => `<div class="opt ${d.music === m.id ? 'on' : ''}" data-a="wzSet" data-k="music" data-v="${m.id}"><div class="t">${m.name}</div><div class="d">Qualidade ×${m.q} · Custo ×${m.cost}</div></div>`).join('')}</div>`;
  },
  // 10 — cenários
  s9() {
    const d = W.d;
    return `<h3 class="mb">Cenários construídos (${d.sets.length})</h3><div class="row wrap" style="gap:6px">${d.sets.map((s, i) => `<span class="chip on">${h(s)} <a data-a="wzDelSet" data-idx="${i}" style="cursor:pointer">✕</a></span>`).join('') || '<span class="muted">Nenhum cenário — o set usa só locações.</span>'}</div>
      <div class="grid g2 mt"><div class="field"><label class="lb">Base</label><select class="inp" id="setBase">${D.SET_BASES.map(b => `<option>${b}</option>`).join('')}</select></div><div class="field"><label class="lb">Estilo</label><select class="inp" id="setStyle">${D.SET_STYLES.map(b => `<option>${b}</option>`).join('')}</select></div></div>
      <button class="btn" data-a="wzAddSet">＋ Construir cenário (${UI.money(E.real(W.fmt().kind === 'film' ? 350000 : 120000))})</button>
      <div class="card mt"><label class="lb">Figurantes: <b style="color:var(--text)">${d.extras}</b></label><input type="range" min="0" max="3000" step="50" value="${d.extras}" data-i="wzNum" data-k="extras"></div>`;
  },
  // 11 — distribuição
  s10() {
    const d = W.d; const F = W.fmt(); const y = E.year();
    if (G.mode === 'author') {
      const chs = E.authorChannels();
      return `<h3 class="mb">Para qual emissora você vai oferecer?</h3><div class="grid g3" style="gap:10px">${chs.map(c => `<div class="opt ${d.authorCh === c.name ? 'on' : ''}" data-a="wzSet" data-k="authorCh" data-v="${h(c.name)}"><div class="t" style="color:${c.color}">${h(c.name)}</div><div class="d">Força ${Math.round(c.str)} · relação ${Math.round(G.buyersRel[c.name] || 0)}${G.author.contract && G.author.contract.ch === c.name ? ' · <b class="good">exclusividade</b>' : ''}</div></div>`).join('')}</div>
        <h3 class="mb mt">Faixa</h3><div class="seg">${[18, 19, 21, 22].map(s => `<button class="${(d.novela.slot || 21) === s ? 'on' : ''}" data-a="wzSlot" data-v="${s}">${s}h</button>`).join('')}</div>`;
    }
    if (d.pitch) return `<div class="note good">Encomenda de <b>${h(d.pitch.buyer)}</b>: quando ficar pronto, o comprador lança a obra. Você recebe ${Math.round(d.pitch.fee * 100)}% do custo como taxa de produção (metade agora, metade na entrega) e bônus por desempenho.</div>`;
    const outs = [];
    if (F.outlets.includes('cinema')) outs.push(['cinema', '🎟️ Cinema', 'Planejar lançamento quando estiver pronto']);
    if (G.tv && F.outlets.includes('tv')) outs.push(['tv', '📡 ' + G.tv.name, 'Entra automaticamente na grade']);
    if (G.stream && F.outlets.includes('streaming')) outs.push(['streaming', '▶️ ' + G.stream.name, 'Original exclusivo']);
    outs.push(['', '🤝 Decidir depois', 'Vender, licenciar ou lançar quando ficar pronto']);
    return `<h3 class="mb">Destino planejado</h3><div class="grid g4" style="gap:10px">${outs.map(([id, n, ds]) => `<div class="opt ${(d.autoOutlet || '') === id ? 'on' : ''}" data-a="wzSet" data-k="autoOutlet" data-v="${id}"><div class="t">${n}</div><div class="d">${ds}</div></div>`).join('')}</div>
      ${F.kind === 'series' ? `<h3 class="mb mt">Estilo de lançamento no streaming</h3><div class="seg">${E.RELEASE_STYLES.map(r => `<button class="${d.releaseStyle === r.id ? 'on' : ''}" data-a="wzSet" data-k="releaseStyle" data-v="${r.id}">${r.name}</button>`).join('')}</div>` : ''}
      ${F.kind === 'film' ? `<div class="card mt"><label class="row"><input type="checkbox" ${d.postCredits ? 'checked' : ''} data-i="wzCheck" data-k="postCredits"> Cena pós-créditos (aumenta expectativa por continuação)</label></div>` : ''}`;
  },
  // 12 — revisão
  s11() {
    const d = W.d; const c = E.draftCost(d); const q = E.previewQuality(d); const fees = c.fees.lines;
    return `<div class="row" style="align-items:flex-start;gap:22px">${UI.poster(Object.assign({ id: d.id }, d, { title: d.title || 'Sem título' }), 'lg')}<div class="grow"><h2 class="serif" style="font-size:34px">${h(d.title || '(título automático)')}</h2><div class="muted mt8">${W.fmt().name} · ${D.G[d.genre].name} · ${E.ORIGINS.find(o => o.id === d.origin.type).name}${d.heroes.length ? ' · ' + d.heroes.join(', ') : ''}</div>
      <p class="mt">${h(d.logline || d.synopsis.slice(0, 280))}</p>
      <table class="tb mt"><tr><th>Função</th><th>Nome</th><th class="num">Cachê</th></tr>${fees.map(l => `<tr><td>${h(l.label)}</td><td>${h(l.name)}</td><td class="num">${UI.money(l.total)}</td></tr>`).join('')}<tr><td colspan="2">Produção (abaixo da linha + cenários + figurantes)</td><td class="num">${UI.money(c.btl + c.setsCost + c.extrasCost + c.musicCost)}</td></tr><tr><td colspan="2"><b>Total</b></td><td class="num"><b>${UI.money(c.total)}</b></td></tr></table>
      ${W.warnings().map(w => `<div class="note warn mt8">⚠️ ${w}</div>`).join('')}</div></div>`;
  },
  warnings() {
    const d = W.d; const out = [];
    if (!d.director) out.push('Sem diretor: a direção vai pesar contra.');
    if (!d.writer && G.mode !== 'author') out.push('Sem roteirista.');
    if (!['telejornal', 'auditorio', 'talk'].includes(d.format) && !d.chars.some(c => c.actor)) out.push('Nenhum ator escalado.');
    if (!d.synopsis) out.push('Sem sinopse: escreva a história para melhorar a nota do roteiro.');
    if (G.mode !== 'author' && E.draftCost(d).total > G.cash && !d.pitch) out.push('Custo maior que o caixa atual.');
    return out;
  },
  start() {
    const d = W.d;
    if (G.mode === 'author') {
      if (!d.authorCh) { UI.toast('Escolha a emissora no passo Distribuição.', 'warn'); W.step = 10; return UI.rerender(); }
      const r = E.authorPitch(d, d.authorCh);
      UI.closeModal();
      if (r.ok || (G.author.contract && G.author.contract.ch === d.authorCh)) { const p = E.authorStart(d, d.authorCh, d.novela.slot || 21); UI.toast(`${d.authorCh} aprovou "${p.title}"!`, 'good'); UI.go('projects'); }
      else { UI.modal(() => ({ title: 'Sinopse recusada', cls: 'narrow', body: `<p>${h(d.authorCh)} não aprovou a sinopse (nota ${r.score}, a emissora exige ${r.need}).</p><p class="muted">Melhore o texto, tente uma emissora menor ou ganhe fama antes.</p>`, foot: `<button class="btn" data-a="closeModal">Fechar</button><button class="btn pri" data-a="wzReopen">Reescrever</button>` })); W.last = d; }
      return;
    }
    const c = E.draftCost(d);
    if (!d.pitch && c.total > G.cash * 1.0 && G.cash < c.total * .25) { UI.toast('Caixa insuficiente para começar (é preciso ao menos 25% do custo).', 'bad'); return; }
    const p = E.startProduction(d);
    UI.closeModal(); UI.toast(`"${p.title}" aprovado! Produção começou.`, 'good'); UI.go('projects');
  }
};
// ações do assistente
UI.A.newProject = () => { if (G.mode === 'producer' && G.pitches.length) UI.go('pitches'); W.open(); };
UI.A.wzStep = d => { W.step = +d.v; UI.rerender(); UI.$('.modal').scrollTop = 0; };
UI.A.wzNext = () => { W.step = Math.min(11, W.step + 1); UI.rerender(); UI.$('.modal').scrollTop = 0; };
UI.A.wzPrev = () => { W.step = Math.max(0, W.step - 1); UI.rerender(); UI.$('.modal').scrollTop = 0; };
UI.A.wzCancel = () => UI.confirm('Descartar produção?', 'O rascunho será perdido.', () => UI.closeAll(), 'Descartar');
UI.A.wzGo = () => W.start();
UI.A.wzReopen = () => { UI.closeModal(); W.open(W.last, 2); };
UI.A.wzFormat = d => { const old = W.d; const nd = E.newDraft(d.v); ['title', 'logline', 'synopsis', 'script', 'chars', 'director', 'writer', 'producer', 'composer', 'crew', 'origin', 'heroes', 'pitch', 'negotiated', 'authorCh'].forEach(k => { if (old[k] !== undefined) nd[k] = old[k]; }); if (old.genre && d.v !== 'novela') nd.genre = old.genre; nd.id = old.id; W.d = nd; UI.rerender(); };
UI.A.wzSet = d => W.set(d.k, d.v);
UI.A.wzSlot = d => { W.d.novela.slot = +d.v; UI.rerender(); };
UI.A.wzTier = d => { W.d.tier = d.v; const [lo, hi] = E.tierRange(d.v, W.d.format); W.d.budget = Math.round((lo + hi) / 2); UI.rerender(); };
UI.A.wzOrigin = d => { W.d.origin = { type: d.v, ipId: null, parentId: null }; UI.rerender(); };
UI.A.wzIP = d => { const ip = E.ipById(d.v); W.d.origin.ipId = d.v; if (!W.d.title) W.d.title = ip.title; W.d.genre = ip.genre; if (!W.d.chars.length) W.d.chars = ip.chars.slice(0, 6).map((n, i) => ({ name: n, actor: null, level: i < 2 ? 'protagonista' : 'coadjuvante', g: /a$/.test(n.split(' ')[0]) ? 'f' : 'm' })); UI.rerender(); };
UI.A.wzBuyIP = d => { if (E.buyIP(d.v)) { UI.A.wzIP(d); UI.refresh(); } else UI.toast('Sem caixa para comprar os direitos.', 'bad'); };
UI.A.wzParent = d => { const nd = E.sequelDraft(d.v); if (nd) { nd.id = W.d.id; nd.origin.type = W.d.origin.type; W.d = Object.assign(nd, { negotiated: {} }); } UI.rerender(); };
UI.A.wzHero = d => { const a = W.d.heroes; const i = a.indexOf(d.v); if (i >= 0) a.splice(i, 1); else { a.push(d.v); const hh = E.heroByName(d.v); if (!W.d.chars.some(c => c.name === d.v)) W.d.chars.push({ name: d.v, actor: null, level: a.length <= 1 ? 'protagonista' : 'coadjuvante', g: /Mulher|Viúva|Feiticeira|Capitã|Tempestade|Jean|Vampira|Gamora|Mística|Arlequina|Hera|Gata|Batgirl|Supergirl|Hela|Ravena|Estelar/.test(d.v) ? 'f' : 'm' }); } W.d.genre = 'heroi'; UI.rerender(); };
UI.A.wzArc = d => { const arc = E.ARCS.find(a => a.id === d.v); W.d.title = arc.name; W.d.origin = { type: 'book', ipId: null, parentId: null, arc: arc.id }; arc.chars.forEach(n => { if (E.heroByName(n) && !W.d.heroes.includes(n)) UI.A.wzHero({ v: n }); }); W.d.format = arc.fmt === 'série' ? 'serie' : 'filme'; UI.rerender(); };
UI.I.wzText = el => { W.d[el.dataset.k] = el.value; if (el.dataset.k === 'synopsis' || el.dataset.k === 'script') { const box = UI.$('#wzAnalysis'); if (box) box.innerHTML = W.analysisHTML(E.analyzeText([W.d.synopsis, W.d.script].join('\n'), W.d.genre, W.d.format)); } };
UI.I.wzNum = (el, e, type) => { W.d[el.dataset.k] = +el.value; if (type === 'change') UI.rerender(); else { const lb = el.parentElement.querySelector('label b'); if (lb) lb.textContent = el.dataset.k === 'budget' ? UI.money(+el.value) : el.dataset.k === 'runtime' ? el.value + ' min' : el.value; } };
UI.I.wzDept = (el, e, type) => { W.d.dept[el.dataset.k] = +el.value; if (type === 'change') UI.rerender(); };
UI.I.wzSel = el => { W.d[el.dataset.k] = el.value || null; UI.rerender(); };
UI.I.wzCheck = el => { W.d[el.dataset.k] = el.checked; };
UI.A.wzLoc = d => { W.d.location = d.v; UI.rerender(); };
UI.A.wzAddSet = () => { W.d.sets.push(UI.$('#setBase').value + ' (' + UI.$('#setStyle').value + ')'); UI.rerender(); };
UI.A.wzDelSet = d => { W.d.sets.splice(+d.idx, 1); UI.rerender(); };
UI.A.wzMakeChars = () => { const an = E.analyzeText([W.d.synopsis, W.d.script].join('\n'), W.d.genre, W.d.format); an.names.slice(0, 10).forEach((n, i) => { if (!W.d.chars.some(c => c.name === n.name)) W.d.chars.push({ name: n.name, g: n.g, actor: null, level: i < 2 ? 'protagonista' : i < 6 ? 'coadjuvante' : 'participacao' }); }); UI.toast(`${an.names.length} personagens criados.`, 'good'); UI.rerender(); };
UI.A.wzAddChar = () => { W.d.chars.push({ name: 'Personagem ' + (W.d.chars.length + 1), g: 'f', actor: null, level: W.d.chars.length < 2 ? 'protagonista' : 'coadjuvante' }); UI.rerender(); };
UI.A.wzDelChar = d => { W.d.chars.splice(+d.idx, 1); UI.rerender(); };
UI.I.wzChar = el => { W.d.chars[+el.dataset.idx][el.dataset.k] = el.value; };
UI.A.wzCharLvl = d => { W.d.chars[+d.idx].level = d.v; UI.rerender(); };
UI.A.wzCharG = d => { W.d.chars[+d.idx].g = d.v; UI.rerender(); };
UI.A.wzClear = d => { if (d.crew) W.d.crew[d.key] = null; else W.d[d.key] = null; UI.rerender(); };
UI.A.wzAutoCast = () => { W.autoCast(W.d); UI.rerender(); };
W.autoCast = (d, opts = {}) => {
  const used = () => new Set(E.draftPeople(d));
  if (!d.chars.length && !['telejornal', 'auditorio', 'talk'].includes(d.format)) for (let i = 0; i < 5; i++) d.chars.push({ name: 'Personagem ' + (i + 1), g: i % 2 ? 'm' : 'f', actor: null, level: i < 2 ? 'protagonista' : 'coadjuvante' });
  d.chars.forEach(c => {
    if (c.actor) return;
    const cand = E.suggest('A', d, { gender: c.g, limit: 20, minFame: opts.minFame }).filter(x => !used().has(x.p.id) && U.chance(E.willJoin(x.p, d)) && x.fee < Math.max(1, d.budget * E.units(d)) * (c.level === 'protagonista' ? .25 : .08));
    if (cand[0]) c.actor = cand[0].p.id;
  });
  [['director', 'D'], ['writer', d.format === 'novela' ? 'N' : 'W'], ['producer', 'P'], ['composer', 'C']].forEach(([k, r]) => { if (d[k] || (k === 'writer' && G.mode === 'author')) return; const s = E.suggest(r, d, { limit: 8 }).filter(x => !used().has(x.p.id)); if (s[0]) d[k] = s[0].p.id; });
  if (['telejornal', 'auditorio', 'talk', 'reality', 'infantil'].includes(d.format) && !d.host) { const s = E.suggest('H', d, { limit: 5 }).filter(x => !used().has(x.p.id)); if (s[0]) d.host = s[0].p.id; }
  ['F', 'E', 'R', 'O', 'V'].forEach(r => { if (d.crew[r]) return; const s = E.suggest(r, d, { limit: 4, country: G.country }).filter(x => !used().has(x.p.id)); if (s[0]) d.crew[r] = s[0].p.id; });
};

// ---------- seletor de talentos ----------
UI.Pick = { role: 'A', q: '', country: '', gender: '', tab: 'suggest', minFame: 0, target: null };
UI.A.wzPick = d => {
  const P = UI.Pick; P.role = d.role; P.q = ''; P.tab = 'suggest'; P.target = { key: d.key, crew: !!d.crew, idx: d.idx != null && d.idx !== '' ? +d.idx : null };
  P.gender = P.target.idx != null ? (W.d.chars[P.target.idx].g || '') : '';
  UI.modal(UI.Pick.render, { cls: 'wide' });
};
UI.Pick.render = () => {
  const P = UI.Pick; const d = W.d;
  let list;
  if (P.tab === 'suggest' && !P.q) list = E.suggest(P.role, d, { gender: P.gender || undefined, country: P.country || undefined, limit: 30, minFame: P.minFame }).map(x => x.p);
  else list = E.searchPeople({ role: P.role, q: P.q, country: P.country || undefined, gender: P.gender || undefined, minFame: P.minFame, limit: 60, fast: true, real: P.tab === 'real' ? true : undefined });
  const kind = D.F[d.format].kind === 'film' ? 'film' : D.F[d.format].kind === 'series' ? 'ep' : 'chapter';
  const lvl = P.target.idx != null ? E.LEVELS[d.chars[P.target.idx].level || 'coadjuvante'].feeMul : 1;
  return { title: 'Escolher: ' + E.ROLE_NAMES[P.role], sub: `${U.num(E.PDB.n + E.PDB.real.length)} profissionais no banco · sua reputação: ${Math.round(G.reputation)}`, body: `
    <div class="row wrap mb"><input class="inp" style="max-width:280px" placeholder="Buscar por nome…" value="${h(P.q)}" data-i="pkQ" id="pkQ"><div class="seg"><button class="${P.tab === 'suggest' ? 'on' : ''}" data-a="pkTab" data-v="suggest">✨ Combina mais</button><button class="${P.tab === 'all' ? 'on' : ''}" data-a="pkTab" data-v="all">Mais famosos</button><button class="${P.tab === 'real' ? 'on' : ''}" data-a="pkTab" data-v="real">Só pessoas reais</button></div>
      <select class="inp" style="max-width:160px" data-i="pkSel" data-k="country"><option value="">Todos os países</option>${D.COUNTRY_ORDER.map(c => `<option value="${c}" ${P.country === c ? 'selected' : ''}>${D.COUNTRIES[c].flag} ${D.COUNTRIES[c].name}</option>`).join('')}</select>
      <div class="seg"><button class="${!P.gender ? 'on' : ''}" data-a="pkG" data-v="">Todos</button><button class="${P.gender === 'f' ? 'on' : ''}" data-a="pkG" data-v="f">Mulheres</button><button class="${P.gender === 'm' ? 'on' : ''}" data-a="pkG" data-v="m">Homens</button></div></div>
    <div class="scroll" style="max-height:60vh"><table class="tb"><tr><th>Nome</th><th>Idade</th><th>Fama</th><th>Talento (est.)</th><th>Gêneros</th><th class="num">Cachê pedido</th><th>Topa?</th><th></th></tr>
    ${list.map(p => { const fee = E.fee(p, kind, P.role) * (P.role === 'A' ? lvl : 1) * (kind === 'film' ? 1 : E.units(d)); const wj = E.willJoin(p, d); const busy = !E.isAvailable(p); return `<tr><td><div class="row">${UI.avatar(p)}<div><b>${h(p.name)}</b> ${p.real ? '<span class="tag acc">real</span>' : ''}<div class="tiny muted">${UI.flag(p.c)} ${p.roles.split('').map(r => E.ROLE_NAMES[r]).slice(0, 2).join(', ')}</div></div></div></td><td>${E.age(p)}</td><td>${UI.stars(E.fameNow(p))}</td><td>${UI.stars(E.talentSeen(p))}</td><td class="tiny">${p.genres.slice(0, 3).map(g => E.TAG_NAMES[g] || g).join(', ')}</td><td class="num">${UI.money(fee)}</td><td>${busy ? '<span class="tag bad">ocupado</span>' : `<span class="tag ${wj > .8 ? 'good' : wj > .4 ? 'warn' : 'bad'}">${Math.round(wj * 100)}%</span>`}</td><td>${busy ? '' : `<button class="btn sm pri" data-a="pkHire" data-id="${p.id}">Negociar</button>`}</td></tr>`; }).join('')}</table>${list.length ? '' : '<div class="empty">Ninguém encontrado com esses filtros.</div>'}</div>` };
};
UI.I.pkQ = U.debounce(el => { UI.Pick.q = el.value; UI.rerender(); const i = UI.$('#pkQ'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 350);
UI.I.pkSel = el => { UI.Pick[el.dataset.k] = el.value; UI.rerender(); };
UI.A.pkTab = d => { UI.Pick.tab = d.v; UI.rerender(); };
UI.A.pkG = d => { UI.Pick.gender = d.v; UI.rerender(); };
UI.A.pkHire = d => {
  const P = UI.Pick; const p = E.person(d.id); const dr = W.d;
  const seed = U.hashStr(dr.id + p.id);
  if ((seed % 1000) / 1000 > E.willJoin(p, dr)) { UI.toast(`${p.name} recusou o convite: reputação da empresa ainda é baixa para essa estrela.`, 'bad'); return; }
  const kind = D.F[dr.format].kind === 'film' ? 'film' : D.F[dr.format].kind === 'series' ? 'ep' : 'chapter';
  const lvl = P.target.idx != null ? E.LEVELS[dr.chars[P.target.idx].level || 'coadjuvante'].feeMul : 1;
  const ask = E.fee(p, kind, P.role) * (P.role === 'A' ? lvl : 1) * (kind !== 'film' && P.role === 'D' ? .6 : 1);
  UI.Neg = { p, ask, offer: ask, role: P.role, msg: '', tries: 0 };
  UI.modal(UI.negRender, { cls: 'narrow' });
};
UI.negRender = () => {
  const N = UI.Neg; const unit = D.F[W.d.format].kind === 'film' ? '' : (W.d.format === 'novela' || D.F[W.d.format].kind === 'show' ? ' por capítulo' : ' por episódio');
  return { title: 'Negociação', body: `<div class="row">${UI.avatar(N.p, 'lg')}<div><h3 style="font-size:20px">${h(N.p.name)}</h3><div class="muted small">${UI.flag(N.p.c)} ${E.age(N.p)} anos · fama ${UI.stars(E.fameNow(N.p))}</div><div class="mt8">Pede: <b>${UI.money(N.ask)}</b>${unit}</div></div></div>
    <div class="card mt"><label class="lb">Sua oferta: <b style="color:var(--text)" id="negV">${UI.money(N.offer)}</b>${unit}</label><input type="range" min="${N.ask * .4}" max="${N.ask * 1.3}" step="${N.ask / 100}" value="${N.offer}" data-i="negOffer"></div>
    ${N.msg ? `<div class="note ${N.msgTone || ''} mt">${N.msg}</div>` : ''}`, foot: `<button class="btn" data-a="closeModal">Desistir</button><button class="btn pri" data-a="negOffer">Fazer oferta</button>` };
};
UI.I.negOffer = el => { UI.Neg.offer = +el.value; UI.$('#negV').textContent = UI.money(+el.value); };
UI.A.negOffer = () => {
  const N = UI.Neg; const r = E.negotiate(N.p.id, N.role, N.offer, W.d); N.tries++;
  if (r.ok) {
    const P = UI.Pick; const id = N.p.id;
    if (P.target.idx != null) W.d.chars[P.target.idx].actor = id;
    else if (P.target.crew) W.d.crew[P.target.key] = id; else W.d[P.target.key] = id;
    W.d.negotiated[id + N.role] = N.offer; // valor unitário acordado
    UI.closeModal(); UI.closeModal(); UI.toast(`${N.p.name} assinou contrato!`, 'good'); UI.rerender(); return;
  }
  if (r.refused || N.tries >= 3) { N.msg = `${N.p.name} se sentiu desrespeitado(a) e encerrou a conversa.`; N.msgTone = 'bad'; UI.rerender(); setTimeout(() => { if (UI.modals.length && UI.Neg === N) { UI.closeModal(); } }, 1600); return; }
  N.msg = `Contraproposta do agente: <b>${UI.money(r.counter)}</b>.`; N.msgTone = 'warn'; N.offer = r.counter; UI.rerender();
};

// ---------- criar só pedindo ----------
UI.A.wzAsk = () => UI.modal(() => ({ title: '✨ Criar só pedindo', cls: 'narrow', body: `<p class="muted">Descreva o que você quer. Ex.: <i>“Uma novela das nove sobre uma família de pescadores na Bahia, com Tony Ramos e Glória Pires”</i> ou <i>“Um filme de terror barato com jovens numa casa assombrada”</i>.</p><textarea class="inp" id="askTxt" style="min-height:140px">${h(W.d && W.d.synopsis || '')}</textarea>`, foot: `<button class="btn" data-a="closeModal">Cancelar</button><button class="btn pri" data-a="askGo">Criar tudo</button>` }));
UI.A.askGo = () => {
  const txt = UI.$('#askTxt').value; const low = U.slug(txt);
  const d = W.d || E.newDraft();
  const fmtMap = [['novela', 'novela'], ['minisserie', 'minisserie'], ['serie animada', 'animada'], ['animada', 'animada'], ['documental', 'docserie'], ['serie', 'serie'], ['reality', 'reality'], ['humor', 'humor'], ['telejornal', 'telejornal'], ['jornal', 'telejornal'], ['auditorio', 'auditorio'], ['talk', 'talk'], ['infantil', 'infantil'], ['filme', 'filme'], ['longa', 'filme']];
  const f = fmtMap.find(([k]) => low.includes(k));
  let nd = E.newDraft(f ? f[1] : d.format); nd.id = d.id; nd.pitch = d.pitch; nd.heroes = d.heroes || []; nd.authorCh = d.authorCh;
  const gscore = D.GENRES.map(g => ({ g, s: g.kw.filter(k => low.includes(U.slug(k))).length + (low.includes(U.slug(g.name)) ? 3 : 0) })).sort((a, b) => b.s - a.s);
  if (gscore[0].s > 0 && nd.format !== 'novela') nd.genre = gscore[0].g.id;
  if (/barat|indie|pequen|baixo orc/.test(low)) { nd.tier = 'baixo'; } else if (/blockbuster|super ?produ|epic|gigante|grande orc/.test(low)) nd.tier = 'blockbuster'; else if (/caro|grande/.test(low)) nd.tier = 'alto';
  const [lo, hi] = E.tierRange(nd.tier, nd.format); nd.budget = Math.round((lo + hi) / 2);
  if (/nove|21h/.test(low)) nd.novela.slot = 21; else if (/sete|19h/.test(low)) nd.novela.slot = 19; else if (/seis|18h/.test(low)) nd.novela.slot = 18;
  nd.synopsis = txt;
  // pessoas reais citadas
  E.PDB.real.forEach(p => { if (low.includes(U.slug(p.name)) && E.isAvailable(p)) {
    if (p.roles.includes('A') && !/dirig|direc/.test(low.split(U.slug(p.name))[0].slice(-25))) nd.chars.push({ name: 'Personagem ' + (nd.chars.length + 1), actor: p.id, g: p.g, level: nd.chars.length < 2 ? 'protagonista' : 'coadjuvante' });
    else if (p.roles.includes('D')) nd.director = p.id; else if (p.roles.includes('N') || p.roles.includes('W')) nd.writer = p.id; else if (p.roles.includes('H')) nd.host = p.id;
  } });
  const an = E.analyzeText(txt, nd.genre, nd.format);
  an.names.slice(0, 6).forEach((n, i) => { const free = nd.chars.find(c => /^Personagem \d+$/.test(c.name)); if (free) free.name = n.name; else nd.chars.push({ name: n.name, g: n.g, actor: null, level: i < 2 ? 'protagonista' : 'coadjuvante' }); });
  const loc = E.locationsAvailable().find(l => low.includes(U.slug(l.name.split(' (')[0])) || low.includes(U.slug(l.name.split(',')[0]))); if (loc) nd.location = loc.id;
  W.autoCast(nd);
  if (!nd.title) nd.title = '';
  W.d = Object.assign(nd, { negotiated: {} });
  UI.closeModal(); W.step = 11; UI.rerender(); UI.toast('Pronto! Revise e aprove.', 'good');
};
