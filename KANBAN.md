# KANBAN — william-wang-portal

## Backlog
1. v2.5 Content: real email + avatar; media check for French L1 / music posts.

## In Progress
- _none_

## Done
- `fuwari-base` (tag) v0 clone of saicaca/fuwari + branch `portal`.
- `57ce0ed` v2.0 Personal Portal: 3-column home (superseded by user call: home 难看不需要 → Fuwari-native home).
- v2.1 Migration + MCP: Typecho 20 posts → `src/content/posts/typecho/*` (php82 PDO export), uploads → `public/uploads` (226M), demo posts removed, profile = William Wang, accent hue 255 (Apple Blue); MCP `mcp/server.js` registered as `william-wang-blog` (posts_list/get/save/delete, site_get/set, site_nav_set, site_build).
- v2.2 Dark QA: zero code changes; dark home + post screenshot PASS (glass tokens readable under `:root.dark`, blue accent consistent).
- v2.3 Domain takeover: `https://anime.bbmi.me` serves THIS portal. NAS static host `/volume1/web/portal` + `portal-server.py` on **:8091** (8090 = UpSnap — that collision hid the server all along); CF tunnel `alist` route anime → `http://localhost:8091`; DNS record must be tunnel type (CNAME → `<tunnel-id>.cfargotunnel.com`; UI shows 隧道/alist — a plain CNAME row gives edge 1016/530). Old chain (CNAME→wwang7.synology.me→npm vhost→typecho) retired; npm vhost conf now points at :8090. Deploy via `./deploy.sh`. Public QA: home/post/img 200, flac 206, vision PASS ×2.
- v2.4 Post polish: real categories from Typecho `typecho_metas` (11 posts → 天文-Astro / 动漫-Anime / 代码-Code / 健康-Health; rest honestly Uncategorized); matlab fences normalized (`Matlab`/`mat` → `matlab`, 10 blocks highlight); graphviz stays txt-fallback (source, not code). `deploy.sh` restart split into separate ssh calls (combined pkill+nohup one-liner silently failed once).