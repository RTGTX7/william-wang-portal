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
- v2.5 Avatar + email: GitHub avatar → `src/assets/images/william-avatar.jpg` (config.ts:56); setsid server restart; real email `williamwang12@cmail.carleton.ca` (config.ts mailto, single source).
- v2.6 Style rollback: user rejected titanium-glass palette → `git checkout fuwari-base -- styles/{main,variables,markdown}.css` + hue 250/fixed:false; navbar = 番剧/漫画/小说/TV + Archive/About/GitHub; markdown.css re-imported main.css (fix deploy exit=127).
- v2.7 Audit fixes (11 items): `<audio>`/gview directives → native HTML, 404 double-safe, about.md, category backfill 18/20, thumbnails via frontmatter `image:` (11 posts).
- v2.7b `<!--markdown-->` marker own-line sweep (10 posts) → bold/strong renders.
- v2.8 Nav TV→归档(alist); navbar brand = home icon only; mobile profile strip (`MobileProfile.astro`, lg:hidden) + sidebar card `hidden lg:flex`; explicit dark-mode text colors on strip; deploy.sh tolerates tar exit-1 (pipefail half-ship → CF 0-byte cache → bare-HTML bug).
- v2.9 Bilingual: 20 `typecho/zh/<id>.md` counterparts (subagent translations, code/math/URLs byte-identical); EN/中文 post toggle (rel=alternate+hreflang); `/zh/` Chinese home route; navbar Zh|En segmented pill far right; `navigator.language` auto-default + `localStorage.ww-lang` override; prev/next & home skip zh twins; `<html lang>` per route.
- v3.0 UI refinement (audit-driven): navbar uniform h-11 + links at ≥xl only (fixes 1024px 114px overflow; menu panel below xl), per-link ↗ arrows removed; card titles text-3xl→text-2xl + accent bar rescaled + meta row contrast /30→/50; widget heading ml-8→ml-4 aligns with content; footer single-line (dup dashed divider removed, mb-12→mb-8); CJK font stack (Roboto + Noto Sans SC/PingFang/YaHei).
- v3.0b audit polish: duplicate in-site Archive nav dropped (alist 归档 stays in nav, /archive/ moves to footer); No-Tags chip hidden when empty; coverless-card enter button = centered 52px square; language pill widened to true stadium.
- v3.1 header redesign (editorial minimalism brief): 72px container / px-6; Home 20px icon in 40px target; links 15px/medium + pink underline active + aria-current; GitHub de-emphasized; search 144-160px h-10 with focus ring; theme/palette/lang all 40×40 + 18px icons; bidirectional sliding lang thumb (CSS keyframes, sessionStorage-gated, swup-aware); prefers-reduced-motion global fallback; links restored at ≥lg (1024) with w-36 search at lg.
- v3.2 mobile repair (mobile brief): hamburger menu = in-flow full-width expandable panel (max-height collapse, pushes content down, never overlaps profile/posts); hamburger moved last + aria-expanded/aria-controls + menu↔close icon swap + Escape/outside-click/link-click close; toolbar order Search→palette→theme→lang→hamburger, gap 6px, px-3 mobile, lang pill 72px mobile / 88px desktop; profile name wraps (no truncate); post divider = hairline solid; verified 320-1440 × closed/open, keyboard nav, light+dark.