#!/bin/bash
# Gera o PNG da TV do hall do LicitaExpo 2027 (1920×1080) a partir da rota
# /licitaexpo-2027/hall.
#   scripts/hall-licitaexpo-2027.sh <saida.png> [--sem-build]
# Precisa do Google Chrome em /Applications. Usa o out/ do build estático.
set -euo pipefail
cd "$(dirname "$0")/.."
SAIDA="${1:?uso: $0 <saida.png> [--sem-build]}"
PORTA=4330

[ "${2:-}" = "--sem-build" ] || npm run build

python3 -c 'import functools,http.server as h,sys
class S(h.ThreadingHTTPServer): request_queue_size=128
S(("127.0.0.1",int(sys.argv[1])),functools.partial(h.SimpleHTTPRequestHandler,directory="out")).serve_forever()' "$PORTA" >/dev/null 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
for _ in $(seq 1 50); do curl -fs "http://127.0.0.1:$PORTA/" >/dev/null && break; sleep 0.1; done

mkdir -p "$(dirname "$SAIDA")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1920,1080 --run-all-compositor-stages-before-draw --virtual-time-budget=15000 \
  --screenshot="$SAIDA" "http://127.0.0.1:$PORTA/licitaexpo-2027/hall.html" 2>/dev/null

sips -g pixelWidth -g pixelHeight "$SAIDA" | tail -2
