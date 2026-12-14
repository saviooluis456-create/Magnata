# Como publicar uma atualização do Magnata

O jogo instalado procura novas versões no arquivo `updates/latest.json` deste repositório
(`saviooluis456-create/Magnata`, nas branches `main` e `claude/adoring-noether-sas40s`) e também na
última **Release**, se houver. Ele usa a maior versão encontrada. Procura ao abrir e pelo botão
**Ajustes → Atualizações** ou **🔄 Atualizações** na tela inicial.

## Passos

1. Faça as mudanças no jogo (`game/app/...`).
2. Aumente a versão em `game/package.json` (ex.: `1.1.0` → `1.2.0`).
3. Gere os arquivos: `bash tools/build-win.sh` (dentro de `game/`). Saem em `game/release/`:
   - `magnata-update-<versão>.json` — atualização rápida (~1,5 MB), aplicada dentro do jogo;
   - `Magnata-Setup-<versão>.exe` — instalador completo.
4. Publique: `node tools/publish-update.js "Novidade 1" "Novidade 2"` — isso grava
   `updates/latest.json` e o pacote em `updates/`. Depois faça commit e push.
   (Opcional: também dá para criar uma Release com a tag `v<versão>` e anexar os dois arquivos.)

## Atualização rápida × instalador completo

- Mudou só a pasta `app/` (telas, regras, dados): a atualização rápida basta. O jogo baixa o pacote,
  guarda em `%APPDATA%\Magnata\app-update\` e reinicia já na versão nova.
- Mudou `main.js` ou `preload.js`: aumente `const SHELL` em `main.js`. O manifesto passa a pedir o
  instalador completo; coloque em `latest.json` o campo `setup` com o link do `.exe` (por exemplo,
  de uma Release). O jogo então baixa e abre o instalador.

Os jogos salvos ficam em `%APPDATA%\Magnata\saves\` e são mantidos nas atualizações.
