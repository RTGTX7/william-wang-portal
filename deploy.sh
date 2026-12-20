#!/usr/bin/env bash
# v2.3+ deploy: build → push dist to NAS → restart static server (:8091)
# Public entry: https://anime.bbmi.me (Cloudflare tunnel "alist" route → http://localhost:8091 on NAS)
set -euo pipefail
cd "$(dirname "$0")"

echo "[1/4] build..."
pnpm run build

echo "[2/4] ship dist to NAS (/volume1/web/portal)..."
# delta sync without local rsync: md5 manifest both sides, ship only changed files
ssh nas 'mkdir -p /volume1/web/portal'
(cd dist && find . -type f -exec md5sum {} +) | sed -E 's/^([0-9a-f]{32})\s*\*/\1 /' | sort -k2 > /tmp/dep-local.md5
ssh nas 'cd /volume1/web/portal && find . -type f -exec md5sum {} +' | sed -E 's/^([0-9a-f]{32})\s*\*/\1 /' | sort -k2 > /tmp/dep-remote.md5
awk 'NR==FNR{r[$2]=$1; next} !(($2 in r) && r[$2]==$1){print $2}' /tmp/dep-remote.md5 /tmp/dep-local.md5 > /tmp/dep-changed.txt
awk 'NR==FNR{l[$2]=1; next} !(($2 in l)){print $2}' /tmp/dep-local.md5 /tmp/dep-remote.md5 > /tmp/dep-deleted.txt
echo "  changed: $(wc -l < /tmp/dep-changed.txt)  deleted: $(wc -l < /tmp/dep-deleted.txt)"
if [ -s /tmp/dep-changed.txt ]; then tar -C dist -cf - -T /tmp/dep-changed.txt | ssh nas 'tar -C /volume1/web/portal -xf -'; fi
if [ -s /tmp/dep-deleted.txt ]; then ssh nas 'cd /volume1/web/portal && xargs -d "\n" rm -f' < /tmp/dep-deleted.txt; fi

echo "[3/4] restart portal-server on NAS (:8091)..."
cat deploy/portal-server.py | ssh nas 'cat > /volume1/web/portal-server.py'
ssh nas 'pkill -f "[p]ortal-server.py"; true'
ssh nas 'cd /volume1/web && setsid python3 portal-server.py >/tmp/portal-server.log 2>&1 </dev/null & sleep 2; netstat -tln | grep ":8091 "'

echo "[4/4] verify public..."
curl -s -m 15 -o /dev/null -w "home:%{http_code} " https://anime.bbmi.me/
curl -s -m 15 -o /dev/null -w "post:%{http_code}\n" https://anime.bbmi.me/posts/typecho/3/
echo "done."