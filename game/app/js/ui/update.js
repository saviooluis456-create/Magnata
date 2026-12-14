/* Magnata — atualizações: procurar, baixar e instalar novas versões */
'use strict';
UI.VERSION = '1.0';
UI.Upd = {
  st: { phase: 'idle', res: null, pct: 0, msg: '', err: '' },
  avail: null,
  get ok() { return !!window.magnataUpd; },
  async init() {
    if (!this.ok) return;
    try { const i = await window.magnataUpd.info(); UI.VERSION = i.version; } catch (e) { }
    window.magnataUpd.onProgress(d => { this.st.pct = d.pct; this.st.msg = d.msg; const now = Date.now(); if (now - (this._t || 0) > 120 || d.pct >= 100) { this._t = now; this.paint(); } });
    // procura em segundo plano ao abrir o jogo
    try { const r = await window.magnataUpd.check(); if (r.ok && r.newer) { this.avail = r; this.st.res = r; this.banner(); } } catch (e) { }
  },
  banner() {
    const r = this.avail; if (!r) return;
    const el = UI.$('#updBanner'); if (el) el.innerHTML = this.bannerHTML();
    if (window.G && UI.$('.shell')) UI.toast(`Nova versão ${r.latest} disponível! Vá em Ajustes → Atualizações.`, 'decision');
  },
  bannerHTML() { const r = this.avail; return r ? `<div class="note good row between" style="margin-bottom:14px"><span>🔄 <b>Nova versão ${h(r.latest)} disponível</b> · você tem a ${h(UI.VERSION)}</span><button class="btn sm pri" data-a="updCheck">Ver e atualizar</button></div>` : ''; },
  paint() { if (UI.modals.some(m => m.render === UI.Upd.render)) UI.rerender(); },
  render() {
    const s = UI.Upd.st, r = s.res;
    const mb = b => b ? (b / 1048576).toFixed(1).replace('.', ',') + ' MB' : '';
    let body = '', foot = '<button class="btn" data-a="closeModal">Fechar</button>';
    if (!UI.Upd.ok) body = `<p class="muted">As atualizações funcionam no jogo instalado no Windows. Esta cópia está rodando fora do aplicativo.</p>`;
    else if (s.phase === 'checking') body = `<div class="empty">🔎 Procurando atualizações…</div>`;
    else if (s.phase === 'error') { body = `<div class="note bad">⚠️ ${h(s.err)}</div><p class="small muted mt">Verifique sua internet e tente de novo.</p>`; foot += '<button class="btn pri" data-a="updCheck">Tentar de novo</button>'; }
    else if (s.phase === 'download') body = `<div class="small muted">${h(s.msg || 'Baixando…')}</div><div class="bar mt8" style="height:12px"><i style="width:${s.pct}%"></i></div><div class="display mt8" style="font-size:34px">${s.pct}%</div><p class="tiny faint">Não feche o jogo.</p>`, foot = '';
    else if (s.phase === 'patched') { body = `<div class="note good">✅ Versão <b>${h(s.version)}</b> instalada! Reinicie para começar a usar.</div>${window.G ? '<p class="small muted mt">Seu jogo atual será salvo antes de reiniciar.</p>' : ''}`; foot = '<button class="btn" data-a="closeModal">Depois</button><button class="btn pri" data-a="updRestart">Reiniciar agora</button>'; }
    else if (s.phase === 'installer') body = `<div class="note good">✅ Instalador baixado. O jogo vai fechar e o instalador da nova versão vai abrir — é só clicar em Instalar.</div>${window.G ? '<p class="small muted mt">Seu jogo foi salvo.</p>' : ''}`, foot = '';
    else if (r && r.ok && !r.newer) body = `<div class="note good">✅ Você já está na versão mais recente (<b>${h(r.current)}</b>).</div>`, foot += '<button class="btn" data-a="updCheck">Procurar de novo</button>';
    else if (r && r.ok && r.newer) {
      body = `<div class="row" style="gap:18px;align-items:flex-start"><div class="display" style="font-size:56px;line-height:1;color:var(--accent2)">${h(r.latest)}</div><div class="grow"><b>${h(r.name)}</b><div class="small muted">Você tem a versão ${h(r.current)}${r.date ? ' · publicada em ' + new Date(r.date).toLocaleDateString('pt-BR') : ''}</div>
        <div class="small mt8">${r.mode === 'patch' ? `⚡ Atualização rápida (${mb(r.size)}) — instala dentro do jogo, sem reinstalar.` : r.mode === 'installer' ? `📦 Esta versão usa o instalador completo (${mb(r.size)}). O jogo baixa e abre o instalador para você.` : '⚠️ Esta versão ainda não tem arquivos para download.'}</div></div></div>
        ${r.notes ? `<div class="card mt" style="white-space:pre-wrap;max-height:300px;overflow:auto"><h3>📝 Novidades</h3><div class="small">${h(r.notes)}</div></div>` : ''}<p class="tiny faint mt">Seus jogos salvos são mantidos.</p>`;
      if (r.mode) foot += '<button class="btn pri" data-a="updApply">Atualizar agora</button>';
    } else body = `<div class="empty">Clique para procurar.</div>`, foot += '<button class="btn pri" data-a="updCheck">Procurar atualização</button>';
    return { title: 'Atualizações', sub: `Versão instalada: ${h(UI.VERSION)}`, cls: 'narrow', body, foot };
  },
  async saveCurrent() { if (window.G && G.company) { try { if (!G.slot) G.slot = 'save_' + U.slug(G.company.name || 'jogo') + '_' + Date.now().toString(36); await E.saveGame(G.slot); } catch (e) { } } }
};
UI.A.updCheck = async () => {
  const U2 = UI.Upd; if (!UI.modals.some(m => m.render === U2.render)) UI.modal(U2.render, { sticky: false });
  if (!U2.ok) return UI.rerender();
  U2.st = { phase: 'checking', res: null, pct: 0 }; UI.rerender();
  const r = await window.magnataUpd.check();
  if (!r.ok) U2.st = { phase: 'error', err: r.error }; else { U2.st = { phase: 'idle', res: r }; U2.avail = r.newer ? r : null; }
  UI.rerender();
};
UI.A.updApply = async () => {
  const U2 = UI.Upd; const res = U2.st.res; if (UI.playing) UI.stopPlay();
  U2.st = { phase: 'download', res, pct: 0, msg: 'Preparando…' }; UI.rerender();
  if (res && res.mode === 'installer') await U2.saveCurrent();
  const r = await window.magnataUpd.apply();
  if (!r.ok) U2.st = { phase: 'error', res, err: 'Falha na atualização: ' + r.error };
  else if (r.mode === 'patch') { U2.st = { phase: 'patched', res, version: r.version }; U2.avail = null; }
  else U2.st = { phase: 'installer', res };
  UI.rerender();
};
UI.A.updRestart = async () => { await UI.Upd.saveCurrent(); window.magnataUpd.restart(); };
