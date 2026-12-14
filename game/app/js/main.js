/* Magnata — inicialização */
'use strict';
(function boot() {
  setTimeout(() => { try { E.initPeople(); UI.Start.show(); UI.Upd.init().then(() => { const v = UI.$('#updVer'); if (v) v.textContent = '🔄 v' + UI.VERSION + ' · Atualizações'; }); } catch (e) { console.error(e); document.body.innerHTML = '<pre style="color:#f88;padding:20px">Erro ao iniciar: ' + U.esc(e.stack || e.message) + '</pre>'; } }, 20);
})();
