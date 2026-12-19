# AGENTS.md — william-wang-portal

## Mission
Fuwari (Astro + Svelte) based **William Wang Personal Portal**:
- `/` = Fuwari-native home: post feed + profile sidebar (user call 2026-12-19: the 3-column dashboard home was ugly/unnecessary; do not resurrect it without asking).
- Posts live at `/posts/<slug>`; `/archive/`, `/about/` preserved from Fuwari.
- Blog management MCP: `mcp/server.js` (registered as `william-wang-blog`) — posts CRUD, site/profile config, navbar links, `pnpm run build`. Post frontmatter key is `published` (astro content schema), NOT `date`.

## Hard rules
1. Every version: `pnpm run build` green → visual QA (preview :4321 + screenshot + vision review) → commit + push `origin` (RTGTX7/william-wang-portal). `upstream` = saicaca/fuwari (reference only, never push).
2. Visual system = **Apple Titanium Silver liquid glass**: bg #F5F5F7 silver, white translucent glass cards (`.card-base` / `.float-panel`), single accent Apple Blue `--accent` oklch(.62 .19 255) ≈ #007AFF, faint blue-violet ambient light. No neon, no black-blue backgrounds, no gray-purple cards.
3. Tokens live in `src/styles/variables.styl` (stylus define) AND duplicated as plain CSS in `src/styles/main.css` — the stylus file only reaches the blog chunk, so main.css is the global source of truth for `--accent` / `--glass-*`.
4. `src/styles/main.css` is imported globally from `src/layouts/Layout.astro` — do not remove that import (page chunks otherwise miss component classes).
5. Content = markdown in `src/content/posts/` (Typecho migration lives in `typecho/`) + `src/config.ts`; managed via the `william-wang-blog` MCP, zero backend.
6. Svelte islands are Fuwari's own (Search, LightDarkSwitch, ArchivePanel); the 3-column portal islands were removed with v2.1.
7. Post list = root `src/pages/[...page].astro` (Fuwari native home); imports use `../`.
8. Dark mode = Fuwari `:root.dark`; glass tokens swap via `:root.dark` overrides in main.css.

## Quality gates
- `pnpm run build` (astro build + pagefind) must pass before push.
- Preview: `pnpm run preview` → http://localhost:4321.
