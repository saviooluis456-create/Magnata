# Como publicar uma atualização do Magnata

O jogo instalado procura novas versões na última **Release** do GitHub deste repositório
(`saviooluis456-create/Magnata`), ao abrir e pelo botão **Ajustes → Atualizações** ou
**🔄 Atualizações** na tela inicial.

## Passos

1. Faça as mudanças no jogo (`game/app/...`).
2. Aumente a versão em `game/package.json` (ex.: `1.1.0` → `1.2.0`).
3. Gere os arquivos: `bash tools/build-win.sh` (dentro de `game/`). Saem em `game/release/`:
   - `magnata-update-<versão>.json` — atualização rápida (~1,5 MB), aplicada dentro do jogo;
   - `Magnata-Setup-<versão>.exe` — instalador completo.
4. Crie uma Release no GitHub com a tag `v<versão>`, escreva as novidades na descrição e anexe
   os dois arquivos.

## Atualização rápida × instalador completo

- Mudou só a pasta `app/` (telas, regras, dados): a atualização rápida basta. O jogo baixa o pacote,
  guarda em `%APPDATA%\Magnata\app-update\` e reinicia já na versão nova.
- Mudou `main.js` ou `preload.js`: aumente `const SHELL` em `main.js` e escreva `[shell N]` (o
  novo número) na descrição da Release. O jogo então baixa e abre o instalador completo.

Os jogos salvos ficam em `%APPDATA%\Magnata\saves\` e são mantidos nas atualizações.
