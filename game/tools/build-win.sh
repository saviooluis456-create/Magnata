#!/usr/bin/env bash
# Gera o instalador do Windows e o pacote de atualização rápida em release/.
# Requer: node, makensis (apt install nsis). Uso: bash tools/build-win.sh
set -euo pipefail
cd "$(dirname "$0")/.."
VERSION=$(node -p "require('./package.json').version")
rm -rf release/win-unpacked
npx electron-builder --win dir --x64
node tools/set-icon.js
(cd installer && makensis -V2 -DVERSION="$VERSION" magnata.nsi)
node tools/make-update.js
ls -la release/*.exe release/*.json
