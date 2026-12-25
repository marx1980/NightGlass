#!/bin/sh
# Assemble the single-page app from src/ and data/.
#   dist/page.html  page body, as published to the Claude artifact
#   index.html      full standalone page, served by GitHub Pages; uses the fonts in fonts/ and works offline through sw.js
set -e
cd "$(dirname "$0")/.."
mkdir -p dist
app() {
  cat src/head.html src/body.html
  echo '<script>'; cat lib/astronomy.browser.min.js; echo; echo '</script>'
  echo '<script>'; cat lib/satellite.min.js; echo '</script>'
  echo '<script>'
  cat data/stars.js; echo
  cat data/cities.js; echo
  cat data/milky.js
  printf 'const SINFO='; cat data/sinfo.json
  printf ';\nconst MINFO='; cat data/minfo.json
  printf ';\nconst CINFO='; cat data/cinfo.json
  printf ';\nconst DSO='; cat data/dso.json
  printf ';\nconst MGAL='; cat data/mgal.json
  printf ';\nconst FIGURES='; cat data/figures.json
  printf ';\nconst WMM='; cat data/wmm.json
  printf ';\nconst CLUSTERS='; cat data/clusters.json
  printf ';\nconst PICS='; cat data/photos.json
  printf ';\nconst LUNA='; cat data/moon.json
  printf ';\nconst LANDS='; cat data/planets.json
  printf ';\nconst PEOPLES='; cat data/skies.json
  printf ';\nconst SOLAR='; cat data/solar.json
  echo ';'
  echo '</script>'
  echo '<script>'; cat data/satmoons.js; echo; echo '</script>'
  echo '<script>'; cat src/app.js; echo '</script>'
}
{
  echo '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap">'
  app
} > dist/page.html
{
  echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#060a14"><link rel="icon" href="icons/favicon.svg" type="image/svg+xml"><link rel="icon" href="icons/icon-192.png" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="icons/apple-touch-icon.png"><link rel="manifest" href="manifest.webmanifest"><link rel="stylesheet" href="fonts/fonts.css"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="NightGlass"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><style>html,body{margin:0}:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}</style></head><body>'
  app
  echo '<script>if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));</script>'
  echo '</body></html>'
} > index.html
echo "built index.html ($(wc -c < index.html) bytes)"
