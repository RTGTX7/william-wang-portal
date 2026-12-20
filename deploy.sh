#!/usr/bin/env bash
# v2.3+ deploy: build → push dist to NAS → restart static server (:8091)
# Public entry: https://anime.bbmi.me (Cloudflare tunnel "alist" route → http://localhost:8091 on NAS)
set -euo pipefail
cd "$(dirname "$0")"

echo "[1/4] build..."
pnpm run build

echo "[2/4] ship dist to NAS (/volume1/web/portal)..."
# tar exits 1 on "file removed/changed as we read it" warnings (concurrent rebuilds); tolerate that code only
{ tar -C dist -cf - . || [ $? -eq 1 ]; } | ssh nas 'mkdir -p /volume1/web/portal && tar -C /volume1/web/portal -xf -'

echo "[3/4] restart portal-server on NAS (:8091)..."
cat deploy/portal-server.py | ssh nas 'cat > /volume1/web/portal-server.py'
ssh nas 'pkill -f "[p]ortal-server.py"; true'
ssh nas 'cd /volume1/web && setsid python3 portal-server.py >/tmp/portal-server.log 2>&1 </dev/null & sleep 2; netstat -tln | grep ":8091 "'

echo "[4/4] verify public..."
curl -s -m 15 -o /dev/null -w "home:%{http_code} " https://anime.bbmi.me/
curl -s -m 15 -o /dev/null -w "post:%{http_code}\n" https://anime.bbmi.me/posts/typecho/3/
echo "done."