#!/usr/bin/env bash
# Rebuild the self-hosted CircuitJS1 simulator that <CircuitSim> embeds.
#
#   scripts/vendor-circuitjs.sh            # the pinned commit
#   scripts/vendor-circuitjs.sh <commit>   # try a newer one
#
# Needs git and Node 22+. Writes static/circuitjs/ (GPL-2.0, see SOURCE.md there).
set -euo pipefail

REPO=https://github.com/pfalstad/circuitjs1.git
COMMIT=${1:-3e80ff794acaaddbbf728dd38086cbb526b46f57}

ROOT=$(cd "$(dirname "$0")/.." && pwd)
OUT="$ROOT/static/circuitjs"
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT

git -C "$WORK" init -q
git -C "$WORK" fetch -q --depth 1 "$REPO" "$COMMIT"
git -C "$WORK" checkout -q FETCH_HEAD

( cd "$WORK/ts" && npm ci --ignore-scripts --no-audit --no-fund && npm run build )

rm -rf "$OUT"
mkdir -p "$OUT"
cp -R "$WORK/ts/dist/." "$OUT"
cp "$WORK/COPYING.txt" "$OUT/COPYING.txt"

# No third-party requests from a lesson page: drop the Dropbox picker, and the
# manifest link that points at falstad.com's own path. Also stop the app from
# registering its offline service worker on our domain (the build has none).
perl -0pi -e 's#[ \t]*<!--[^>]*dropbox[^>]*-->\n##i; s#[ \t]*<script[^>]*dropbox\.com[^>]*></script>\n##i; s#[ \t]*<link rel="manifest" href="/circuit/manifest\.json">\n##; s#<head>\n#<head>\n  <script>if (navigator.serviceWorker) navigator.serviceWorker.register = function () { return Promise.resolve({scope: "off"}); };</script>\n#' \
    "$OUT/circuitjs.html"

cat > "$OUT/SOURCE.md" <<NOTE
# CircuitJS1

Electronic circuit simulator by Paul Falstad and Iain Sharp, licensed under the
GNU GPL version 2 or later (COPYING.txt).

- Source: https://github.com/pfalstad/circuitjs1/tree/$COMMIT
- Built with \`scripts/vendor-circuitjs.sh\`
- Changes from upstream, all in circuitjs.html: the Dropbox script and manifest
  link are removed, and service worker registration is switched off.
NOTE

du -sh "$OUT"
