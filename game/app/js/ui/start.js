/* Magnata — tela inicial: novo jogo e carregar */
'use strict';
UI.Start = {
  st: { name: '', color: '#7C5CFF', emblem: 'star', country: 'BR', year: 1990, mode: 'studio', theme: 'futuro', universe: 'Marvel', founder: '', gender: 'm', tab: 'new' },
  saves: [],
  async show() {
    document.body.className = '';
    UI.applyTheme(this.st.theme);
    UI.$('#app').innerHTML = '<div class="loading"><div class="ld">MAGNATA</div></div>';
    try { this.saves = await E.listSaves(); } catch (e) { this.saves = []; }
    this.draw();
  },
  minYear() { const m = D.MODES.find(x => x.id === this.st.mode); if (m.minYear === 'tv') return D.COUNTRIES[this.st.country].tv; return Math.max(1950, m.minYear); },
  draw() {
    const s = this.st; const C = D.COUNTRIES;
    if (s.year < this.minYear()) s.year = this.minYear();
    const reelFilms = E.realFilms().filter((f, i) => i % 9 === 0).slice(0, 18);
    const fakeG = window.G; window.G = window.G || null;
    const reel = reelFilms.map(f => UI.poster({ id: f.id, title: f.title, genre: f.genre, year: f.year })).join('');
    const colors = ['#7C5CFF', '#E50914', '#D4AF37', '#2EC4B6', '#FF2E88', '#2563EB', '#16A34A', '#F97316', '#111827', '#9333EA'];
    const preview = { name: s.name || 'Sua Empresa', color: s.color, emblem: s.emblem };
    const tab = s.tab;
    UI.$('#app').innerHTML = `<div class="start">
      <div class="l"><div class="reel">${reel}${reel}</div>
        <div style="position:relative;z-index:2"><div class="tiny faint" style="letter-spacing:.3em;font-weight:800">CINEMA · TV · STREAMING · 1950–2026</div>
        <div class="logo">MAGNATA</div><div class="tag2">Construa um império do entretenimento.</div>
        <div class="row wrap mt" style="gap:8px"><span class="chip">🎬 ${U.num(E.realFilms().length)} filmes reais</span><span class="chip">⭐ ${U.num(200000 + D.PEOPLE_RAW.trim().split('\n').length)} profissionais</span><span class="chip">📺 ${D.RIVAL_SHOWS.length + E.NOVELAS.length} programas e novelas reais</span><span class="chip">🌎 8 países jogáveis</span><span class="chip">🏆 ${D.AWARDS.length + D.FESTIVALS.length} premiações e festivais</span></div></div>
      </div>
      <div class="r">
        <div class="row" style="justify-content:flex-end;margin-bottom:10px"><button class="btn sm ghost" id="updVer" data-a="updCheck" title="Procurar atualização">🔄 v${h(UI.VERSION)} · Atualizações</button></div>
        <div id="updBanner">${UI.Upd.bannerHTML()}</div>
        <div class="tabs"><button class="${tab === 'new' ? 'on' : ''}" data-a="stTab" data-v="new">Novo jogo</button><button class="${tab === 'load' ? 'on' : ''}" data-a="stTab" data-v="load">Carregar (${this.saves.length})</button></div>
        ${tab === 'load' ? this.loadHTML() : `
        <div class="card glow">
          <div class="row" style="gap:16px;align-items:flex-start">${UI.logo(preview, 76)}<div class="grow">
            <div class="field"><label class="lb">Nome da empresa</label><input class="inp" data-i="stName" value="${h(s.name)}" placeholder="Ex.: Aurora Filmes"></div>
            <div class="row wrap" style="gap:6px">${colors.map(c => `<div class="swatch ${s.color === c ? 'on' : ''}" style="background:${c}" data-a="stSet" data-k="color" data-v="${c}"></div>`).join('')}<input type="color" value="${s.color}" data-i="stColor" style="width:34px;height:30px;border:0;background:none"></div>
            <div class="row wrap mt8" style="gap:6px">${Object.keys(UI.EMBLEMS).map(k => `<div data-a="stSet" data-k="emblem" data-v="${k}" style="cursor:pointer;opacity:${s.emblem === k ? 1 : .45}">${UI.logo({ name: preview.name, color: '#333', emblem: k }, 32)}</div>`).join('')}</div>
          </div></div>
        </div>
        <div class="card"><label class="lb">Modo de jogo</label><div class="grid g3" style="gap:10px">${D.MODES.map(m => `<div class="opt ${s.mode === m.id ? 'on' : ''}" data-a="stSet" data-k="mode" data-v="${m.id}"><div class="ic">${m.icon}</div><div class="t">${m.name}</div><div class="d">${m.desc}</div></div>`).join('')}</div>
          ${s.mode === 'heroes' ? `<div class="row mt"><label class="lb" style="margin:0">Universo</label><div class="seg"><button class="${s.universe === 'Marvel' ? 'on' : ''}" data-a="stSet" data-k="universe" data-v="Marvel">Marvel</button><button class="${s.universe === 'DC' ? 'on' : ''}" data-a="stSet" data-k="universe" data-v="DC">DC</button></div></div>` : ''}
          ${s.mode === 'author' ? `<div class="grid g2 mt"><div><label class="lb">Seu nome (autor)</label><input class="inp" data-i="stFounder" value="${h(s.founder)}" placeholder="Seu nome"></div><div><label class="lb">Gênero</label><div class="seg"><button class="${s.gender === 'm' ? 'on' : ''}" data-a="stSet" data-k="gender" data-v="m">Masculino</button><button class="${s.gender === 'f' ? 'on' : ''}" data-a="stSet" data-k="gender" data-v="f">Feminino</button></div></div></div>` : ''}
        </div>
        <div class="grid g2">
          <div class="card"><label class="lb">País-sede</label><div class="row wrap" style="gap:6px">${D.COUNTRY_ORDER.map(c => `<span class="chip click ${s.country === c ? 'on' : ''}" data-a="stSet" data-k="country" data-v="${c}">${C[c].flag} ${C[c].name}</span>`).join('')}</div><div class="tiny muted mt8">Moeda: ${C[s.country].sym} · Mercado de TV: ${C[s.country].mainMarket}</div></div>
          <div class="card"><label class="lb">Ano inicial: <b style="color:var(--text);font-size:16px">${s.year}</b></label><input type="range" min="${this.minYear()}" max="2026" value="${s.year}" data-i="stYear"><div class="row between tiny faint"><span>${this.minYear()}</span><span>2026</span></div><div class="tiny muted mt8">${this.eraText(s.year)}</div></div>
        </div>
        <div class="card"><label class="lb">Tema visual</label><div class="row wrap" style="gap:8px">${D.THEMES.map(t => `<div class="themeopt ${s.theme === t.id ? 'on' : ''}" data-a="stSet" data-k="theme" data-v="${t.id}" style="background:${t.bg}"><div class="row" style="gap:4px"><i style="width:14px;height:14px;border-radius:4px;background:${t.accent}"></i><i style="width:14px;height:14px;border-radius:4px;background:${t.accent2}"></i></div><div class="tiny" style="color:${t.text};margin-top:4px;font-weight:700">${t.name}</div></div>`).join('')}</div></div>
        <button class="btn pri lg" data-a="stStart">Começar em ${s.year} →</button>`}
      </div></div><div id="modals"></div><div class="toasts"></div>`;
    window.G = fakeG;
  },
  eraText(y) {
    if (y < 1960) return 'Era de ouro dos estúdios, TV recém-nascida, Technicolor e CinemaScope.';
    if (y < 1975) return 'Nova Hollywood, TV em expansão, novelas diárias no Brasil.';
    if (y < 1990) return 'Blockbusters, VHS, TV em cores e grandes novelas.';
    if (y < 2005) return 'Multiplex, DVD, efeitos digitais e TV a cabo.';
    if (y < 2015) return 'Universos compartilhados, 3D, chegada do streaming.';
    return 'Guerra do streaming, pandemia, IMAX e volumes de LED.';
  },
  loadHTML() {
    if (!this.saves.length) return '<div class="empty">Nenhum jogo salvo ainda.</div>';
    return `<div class="col">${this.saves.map(s => `<div class="save" data-a="stLoad" data-slot="${h(s.slot)}">${UI.logo({ name: s.name, color: s.color || '#7C5CFF', emblem: s.emblem || 'star' }, 46)}<div class="grow"><div style="font-weight:800">${h(s.name)} ${s.slot.startsWith('auto') ? '<span class="tag">automático</span>' : ''}</div><div class="small muted">${(D.MODES.find(m => m.id === s.mode) || {}).name || ''} · ${(D.COUNTRIES[s.country] || {}).flag || ''} · ${h(s.date)} · reputação ${Math.round(s.rep)}</div><div class="tiny faint">salvo em ${new Date(s.savedAt).toLocaleString('pt-BR')}</div></div><button class="btn sm danger" data-a="stDel" data-slot="${h(s.slot)}">Apagar</button></div>`).join('')}</div>
    <div class="row mt"><button class="btn" data-a="stImport">Importar arquivo .magnata</button><input type="file" id="importFile" accept=".magnata,.json" class="hide"></div>`;
  }
};
UI.A.stTab = d => { UI.Start.st.tab = d.v; UI.Start.draw(); };
UI.A.stSet = d => { UI.Start.st[d.k] = d.v; if (d.k === 'theme') UI.applyTheme(d.v); UI.Start.draw(); };
UI.I.stName = el => { UI.Start.st.name = el.value; };
UI.I.stFounder = el => { UI.Start.st.founder = el.value; };
UI.I.stColor = (el, e, type) => { UI.Start.st.color = el.value; if (type === 'change') UI.Start.draw(); };
UI.I.stYear = (el, e, type) => { UI.Start.st.year = +el.value; const lb = el.parentElement.querySelector('label b'); if (lb) lb.textContent = el.value; if (type === 'change') UI.Start.draw(); };
UI.A.stStart = () => {
  const s = UI.Start.st;
  if (!s.name.trim()) s.name = s.mode === 'author' ? (s.founder || 'Autor') + ' Produções' : s.mode === 'tv' ? 'Rede Aurora' : s.mode === 'streaming' ? 'Aurora' : 'Aurora Filmes';
  UI.$('#app').innerHTML = '<div class="loading"><div class="ld">MAGNATA</div></div>';
  setTimeout(() => {
    E.newGame({ name: s.name.trim(), color: s.color, emblem: s.emblem, country: s.country, year: s.year, mode: s.mode, theme: s.theme, universe: s.universe, founder: s.founder || 'Você', gender: s.gender });
    UI.screen = 'dash'; UI.params = {}; UI.lastAuto = G.t;
    UI.renderShell();
    UI.tutorial();
  }, 30);
};
UI.A.stLoad = async d => {
  try { UI.$('#app').innerHTML = '<div class="loading"><div class="ld">CARREGANDO</div></div>'; await E.loadGame(d.slot); UI.screen = 'dash'; UI.params = {}; UI.lastAuto = G.t; UI.renderShell(); }
  catch (e) { alert('Não foi possível carregar: ' + e.message); UI.Start.show(); }
};
UI.A.stDel = (d, el, e) => { e.stopPropagation(); UI.confirm('Apagar jogo salvo?', 'Essa ação não pode ser desfeita.', async () => { await E.deleteSave(d.slot); UI.Start.show(); }, 'Apagar'); };
UI.A.stImport = () => {
  const inp = UI.$('#importFile'); inp.onchange = () => {
    const f = inp.files[0]; if (!f) return; const r = new FileReader();
    r.onload = () => { try { E.initPeople(); E.loadFromString(r.result); G.slot = null; UI.screen = 'dash'; UI.renderShell(); } catch (e) { alert('Arquivo inválido: ' + e.message); } };
    r.readAsText(f);
  }; inp.click();
};
UI.tutorial = () => {
  const m = G.mode;
  const tips = {
    studio: ['Crie sua primeira produção no botão “＋ Nova produção”.', 'Escolha formato, gênero, elenco e orçamento no assistente de 12 passos — ou use “Criar só pedindo”.', 'Quando ficar pronto, lance no cinema, na TV, no streaming ou venda para outra empresa.'],
    producer: ['Veja os pedidos de emissoras, streamings e estúdios em “Pedidos”.', 'Aceite um pedido para produzir sob encomenda: o comprador paga a produção e você recebe a taxa.', 'Projetos próprios podem ser vendidos ao melhor comprador.'],
    streaming: ['Seu catálogo começa pequeno: licencie filmes e séries em “Streaming”.', 'Produza originais para subir no Top 10 e atrair assinantes.', 'Expanda para outros países quando o streaming chegar lá.'],
    tv: ['Monte a grade de 24 horas da sua emissora em “Emissora”.', 'Produza novelas, telejornais e realities; compre enlatados, filmes e esportes.', 'Acompanhe o Ibope minuto a minuto e venda publicidade.'],
    author: ['Você é um(a) roteirista. Escreva uma sinopse e ofereça às emissoras em “Minha carreira”.', 'Durante a exibição, a emissora fará pedidos — e a audiência decide seu futuro.', 'Sucesso traz fama, contratos de exclusividade e salários maiores.'],
    heroes: ['Seus personagens estão em “Universo”. Alguns podem estar licenciados a outros estúdios.', 'Crie filmes com heróis e vilões (passo “Heróis” no assistente) para construir um universo compartilhado.', 'O sucesso aumenta o impulso do universo — cuidado com a fadiga do público.']
  }[m];
  UI.modal(() => ({ title: `Bem-vindo, ${h(G.company.founder !== 'Você' ? G.company.founder : 'magnata')}!`, cls: 'narrow', body: `<div class="col">${tips.map((t, i) => `<div class="row" style="align-items:flex-start"><span class="chip">${i + 1}</span><span>${t}</span></div>`).join('')}<div class="note">Atalhos: <b>Espaço</b> avança 1 semana · <b>P</b> toca/pausa · <b>N</b> nova produção · <b>Ctrl+S</b> salva · <b>F11</b> tela cheia.</div></div>`, foot: `<button class="btn pri" data-a="closeModal">Vamos lá</button>` }));
};
