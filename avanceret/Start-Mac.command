#!/bin/sh
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  echo "Du mangler Node.js. Hent det på https://nodejs.org, og prøv igen."
  read -r _
  exit 1
fi
node start.mjs
