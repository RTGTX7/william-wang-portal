# KANBAN — william-wang-portal

## Backlog
1. v2.2 Dark mode QA: glass tokens + aurora under :root.dark, screenshot both themes.
2. v2.3 Domain takeover: anime.bbmi.me → this portal (CF tunnel route swap).
3. v2.4 Post polish: real categories from Typecho metas (all posts show "Uncategorized"); graphviz/mat code fences fallback to txt.
4. v2.5 Content: real email + avatar; media check for French L1 / music posts.

## In Progress
- _none_

## Done
- `fuwari-base` (tag) v0 clone of saicaca/fuwari + branch `portal`.
- `57ce0ed` v2.0 Personal Portal: 3-column home (superseded by user call: home 难看不需要 → Fuwari-native home).
- v2.1 Migration + MCP: Typecho 20 posts → `src/content/posts/typecho/*` (php82 PDO export), uploads → `public/uploads` (226M), demo posts removed, profile = William Wang, accent hue 255 (Apple Blue); MCP `mcp/server.js` registered as `william-wang-blog` (posts_list/get/save/delete, site_get/set, site_nav_set, site_build).