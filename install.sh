#!/bin/sh
# Arranque local de SIF Docs (portafolio). No es un instalador .exe / .msi / .dmg.
set -e
cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1; then
  echo "Falta Node.js 22 o superior. Instálalo desde https://nodejs.org y volvé a correr este script."
  exit 1
fi

MAJOR=$(node -p "process.versions.node.split('.')[0]")
if [ "$MAJOR" -lt 20 ]; then
  echo "Node está en la versión $(node -v). Hace falta 20 o más."
  exit 1
fi

echo "Instalando dependencias…"
npm install
echo ""
echo "Listo. Para ver el portafolio:"
echo "  npm run dev"
echo "Se abre en http://127.0.0.1:8080"
echo ""
echo "Esto no instala un programa en el escritorio. SIF Docs es un sitio: se usa en el navegador o se publica en un hosting."
