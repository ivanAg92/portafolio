#!/usr/bin/env bash
set -euo pipefail

BUCKET="portafolio-ivan-arguello-038269110810"
DISTRIBUTION_ID="E3R39I7XKXMIZC"

npm run build

# JS/CSS con hash en el nombre (ej. index-BN43IPmK.js): el contenido de un
# archivo con ese nombre nunca cambia, así que el navegador y CloudFront
# pueden guardarlo "para siempre" (1 año, immutable = ni revalida).
aws s3 sync dist/ "s3://$BUCKET" \
  --delete \
  --exclude "index.html" \
  --cache-control "public,max-age=31536000,immutable"

# index.html SÍ cambia en cada deploy (referencia los nuevos archivos con
# hash) pero su nombre nunca cambia, así que no puede cachearse igual:
# forzamos a que el navegador siempre revalide con el servidor.
aws s3 cp dist/index.html "s3://$BUCKET/index.html" \
  --cache-control "no-cache"

# Solo index.html necesita invalidación: los archivos con hash son
# "nuevos" en cada deploy (nombre distinto), CloudFront nunca tuvo
# cacheada esa URL, así que no hay nada que invalidar ahí.
aws cloudfront create-invalidation \
  --distribution-id "$DISTRIBUTION_ID" \
  --paths "/index.html"
