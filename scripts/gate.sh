#!/usr/bin/env bash
# Gate da pagina da organizacao roqueos-games: os testes de tests/ (node --test, sem
# dependencia) conferem profile/ (vitrine, icones e README) contra os scripts que a geram.
# A geracao em si (scripts/gerar.mjs) precisa do gh e dos repos clonados ao lado: fica manual.
set -euo pipefail
cd "$(dirname "$0")/.."
node --version
node --test tests/*.test.mjs
