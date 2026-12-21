# Kit Natal CRIA · Creche Gilmar Ribeiro

Kit de design para a cobertura da Festa de Natal (stories, tempo real, feed, carrossel e reels).

- `src/kit.js` — biblioteca vetorial (paleta, logo redesenhado, elementos natalinos, etiquetas CRIA). Texto vira contorno via opentype.js.
- `src/templates.js` — catálogo de todos os designs (lower thirds, molduras, grades, feed, reels, stickers, elementos, destaques).
- `src/vinheta.js` + `src/audio.py` — vinheta animada e trilha (Jingle Bells, domínio público, sintetizada).
- `src/render.js` — gera o pacote em PNG 4K + SVG; `src/qa.py` — relatório de qualidade (10 fatores); `src/sheet.py` — prévias.
- `plataforma/` — Estúdio Natal CRIA: escolhe o design, recebe fotos/vídeos e exporta a arte pronta.

Gerar o pacote: `node src/render.js <saida>/Kit` · vinheta: `node src/vinheta_render.js <frames> 1080 1920 30 8`.
