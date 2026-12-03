#!/bin/bash
# Gera o PDF da apresentação comercial do LicitaExpo 2027 (A4, 7 páginas) a
# partir da rota de impressão /licitaexpo-2027/apresentacao.
#   scripts/apresentacao-licitaexpo-2027.sh <saida.pdf> [--sem-build]
# Precisa do Google Chrome em /Applications. Usa o out/ do build estático.
set -euo pipefail
cd "$(dirname "$0")/.."
SAIDA="${1:?uso: $0 <saida.pdf> [--sem-build]}"
PORTA=4329

[ "${2:-}" = "--sem-build" ] || npm run build

# http.server com fila de 128 (o padrão, 5, recusa conexões quando o Chrome pede
# as imagens em paralelo, e o PDF sai sem uma delas).
python3 -c 'import functools,http.server as h,sys
class S(h.ThreadingHTTPServer): request_queue_size=128
S(("127.0.0.1",int(sys.argv[1])),functools.partial(h.SimpleHTTPRequestHandler,directory="out")).serve_forever()' "$PORTA" >/dev/null 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
for _ in $(seq 1 50); do curl -fs "http://127.0.0.1:$PORTA/" >/dev/null && break; sleep 0.1; done

mkdir -p "$(dirname "$SAIDA")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --run-all-compositor-stages-before-draw \
  --virtual-time-budget=15000 --print-to-pdf="$SAIDA" \
  "http://127.0.0.1:$PORTA/licitaexpo-2027/apresentacao.html" 2>/dev/null

# Toda imagem da página precisa estar no PDF (fotos + logos).
ESPERADO=$(grep -o '<img ' out/licitaexpo-2027/apresentacao.html | wc -l | tr -d ' ')
# (PNG com transparência vira 2 objetos, por isso "pelo menos".)
NO_PDF=$(python3 -c 'import re,sys;print(len(re.findall(rb"/Subtype\s*/Image",open(sys.argv[1],"rb").read())))' "$SAIDA")
[ "$NO_PDF" -ge "$ESPERADO" ] || { echo "PDF com $NO_PDF imagens; a página tem $ESPERADO. Rode de novo." >&2; exit 1; }

# Teto do WhatsApp: 5 MB. Acima de 4,5 MB, comprime as imagens com o Ghostscript.
TAM=$(stat -f%z "$SAIDA")
if [ "$TAM" -gt 4500000 ]; then
  gs -q -sDEVICE=pdfwrite -dPDFSETTINGS=/printer -dNOPAUSE -dBATCH -sOutputFile="$SAIDA.tmp" "$SAIDA"
  mv "$SAIDA.tmp" "$SAIDA"
fi
PAGS=$(gs -q -dNODISPLAY -dNOSAFER -c "($SAIDA) (r) file runpdfbegin pdfpagecount = quit")
echo "$SAIDA: $PAGS páginas, $(( $(stat -f%z "$SAIDA") / 1024 )) KB"
