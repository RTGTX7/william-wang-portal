# AGENTS.md — william-wang-portal

## Mission
Fuwari (Astro + Svelte) based **William Wang Personal Portal**:
- `/` = three-column Personal Portal (left: category nav of sites/projects; middle: functional dashboard; right: clock / weather / calendar / tasks).
- `/blog/` = mature Fuwari post list + `/posts/<slug>` markdown articles (preserved).
- `/archive/`, `/about/` preserved from Fuwari.

## Hard rules
1. Every version: `pnpm run build` green → visual QA (preview :4321 + screenshot + vision review) → commit + push `origin` (RTGTX7/william-wang-portal). `upstream` = saicaca/fuwari (reference only, never push).
2. Visual system = **Apple Titanium Silver liquid glass**: bg #F5F5F7 silver, white translucent glass cards (`.card-base` / `.float-panel`), single accent Apple Blue `--accent` oklch(.62 .19 255) ≈ #007AFF, faint blue-violet ambient light. No neon, no black-blue backgrounds, no gray-purple cards.
3. Tokens live in `src/styles/variables.styl` (stylus define) AND duplicated as plain CSS in `src/styles/main.css` — the stylus file only reaches the blog chunk, so main.css is the global source of truth for `--accent` / `--glass-*`.
4. `src/styles/main.css` is imported globally from `src/layouts/Layout.astro` — do not remove that import (page chunks otherwise miss component classes).
5. Content = data files, zero backend: `src/data/links.ts` (nav categories + links), `src/data/portal.ts` (profile/projects/research/system). Hermes edits these to update the portal.
6. Interactive islands are Svelte (`src/components/portal/*.svelte`, `client:idle`): Clock, Weather, Tasks, Calendar. Keep them thin; state in localStorage.
7. Blog route: posts list lives at `src/pages/blog/[...page].astro` (moved from root); keep its relative imports `../../`.
8. Dark mode = Fuwari `:root.dark`; glass tokens swap via `:root.dark` overrides in main.css.

## Quality gates
- `pnpm run build` (astro build + pagefind) must pass before push.
- Preview: `pnpm run preview` → http://localhost:4321.
