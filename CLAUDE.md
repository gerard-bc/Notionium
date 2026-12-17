# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```sh
npm run dev       # Vite dev server with HMR
npm run build     # type-check (tsc -b), then production build into dist/
npm run lint      # ESLint over the whole repo
npm run preview   # serve the built dist/
```

No test runner is configured, so there is no way to run tests (single or otherwise) yet.

Vite does not type-check during `dev`; use `npm run build` to catch type errors.

## Architecture

Single-page client app: React 19, TypeScript, Vite, Tailwind CSS v4 and `react-router`. `src/main.tsx` wraps `src/App.tsx` in a `BrowserRouter`. Routes: `/` (`src/pages/HomePage.tsx`, the blog home) and `/proyectos/:slug` (`src/pages/ArticlePage.tsx`). There is no state library or backend. The only persistence is the theme choice in `localStorage` (key `tema`: `glaciar` or `glaciar-hondo`).

`App.tsx` nests `SoundProvider` > `MotionProvider` > `<Fog />` + the routes. Each provider is split in two files: `useX.ts` (context and hook) and `XProvider.tsx` (component), so ESLint's react-refresh rule stays happy.

- Tailwind v4 is wired through the `@tailwindcss/vite` plugin and `@import 'tailwindcss'` in `src/index.css`. There is no `tailwind.config.js`.
- **Design tokens:** `src/styles/tokens.css` is the single source of every visual value (colors for the two themes, type, spacing, layout sizes, durations, fog, panel blur, theme switch, icons). Components never hardcode values; they read tokens with Tailwind's variable syntax, e.g. `gap-(--space-lg)`, `text-(length:--text-meta)`. Under `prefers-reduced-motion` the motion tokens drop to 0. Exceptions: the sound constants (pitch, length, gain) live at the top of `SoundProvider.tsx`, and the fog blob placement and drift distances live in `animations.css`. The layout breakpoint `--breakpoint-rail: 1200px` is declared in an `@theme` block at the end of `tokens.css` and used as the `rail:` variant.
- **Fonts:** Space Mono = headings and section labels (`--font-display`, `--font-label`); Inter = UI (`--font-ui`); Open Sans = reading text and index titles (`--font-read`). Loaded by the Google Fonts `<link>` in `index.html`: change a family in both places.
- **Theme:** two themes, `glaciar` (light, default) and `glaciar-hondo` (deep). The `data-theme` attribute on `<html>` switches palettes. A script in `index.html` sets it before first paint (saved choice, else system preference: dark gives `glaciar-hondo`; unknown saved values are ignored). `ThemeToggle` is a sun/moon switch (`role="switch"`, no outline, no colour names). `--fog-1` (#6c929f) is for fog, hairlines and swatches only, never for text on the light theme (about 2.8:1): use `--muted`.
- **Fog:** `Fog.tsx` is a fixed, `-z-10`, click-through layer with two masked zones (hero, margins) of blurred blobs. `src/styles/animations.css` holds the blob classes and the drift keyframes (`transform` only). Under reduced motion the drift stops and the static haze stays.
- **Motion freeze:** `MotionProvider` exposes `still`, `register`, `unregister`, `lock`. `PermissionsDemo` registers an `IntersectionObserver`; while any demo is on screen, or once any demo has been used (kept in memory until reload), `Fog` sets `--fog-play-state: paused`. A demo must never run against moving ambient motion.
- **Sound:** always on, no toggle, no storage. `SoundProvider` owns one `AudioContext`, created inside the first click that calls `play()` (browsers need a user gesture). Sounds only play from clicks: `navigate` (index row click, back-link click, in `ProjectRow` and `ArticleRail`) and `change` (demo state change in `PermissionsDemo`). Cues are short sine blips. To add a cue: extend `Cue` in `useSound.ts`, add it to `CUES` in `SoundProvider.tsx`, call `play('name')` from a click handler.
- **Home page:** left-aligned column: the welcome sentence (`site.intro`, h1) and a muted note (`site.introNote`), then the article list with generous row padding (`--row-pad`), then a footer with the personal links in one row. Everything fits one window: spacing tokens (`--home-gap`, `--home-block-gap`, `--row-pad`) and `--text-intro` follow the window height (vh). Rows show title, year and arrow only (no numbers), and only real articles are listed.
- **Article layout:** `ArticlePage` is one column below `--breakpoint-rail` (the `ArticleRail` goes at the bottom, not sticky) and a row from that width up. In the row, `ArticleRail` (back-link "back" with a return arrow, site name, Year/Topic, theme switch) is on the left and sticky, with a wide gap (`--rail-gap`) before the content column (`flex: 999 1 var(--content-basis)`, `min-w-0`). The column holds `ArticleHero`, `ArticleBlocks` and `ArticleFooter` (personal links only).
- **Links:** `SiteLinks` reads `site.json`: the portfolio link is plain text in the foreground colour, medium weight, always underlined with a ↗; the LinkedIn one is an icon (`"icon": "linkedin"`, with an `aria-label`).
- **Articles are data:** each article is a JSON file in `src/content/articles/`, registered by slug in `src/content/articles.ts`. It has a fixed hero (number, year, topic, title, subtitle, optional image) and an ordered `blocks` list of `text` and `figure` blocks, drawn by `src/components/ArticleBlocks.tsx`. A `text` block has an optional `heading` (small section label, drawn by `SectionLabel`), an optional `lead` (large sentence) and `content` items: paragraphs, `stats`, `references`, or a `demo`. A demo is an item inside a text block (not its own block); it renders in a frosted panel (`--panel`, `--panel-edge`, `--blur-panel`). To add a new block type: extend the types in `articles.ts`, write one component, add a `case` in `ArticleBlocks`. To add a new demo: add its type in `articles.ts`, its component, and a branch in `TextSection`; register it with `useMotion` like `PermissionsDemo`. Site texts, section label and links are in `src/content/site.json`.
- One component per file in `src/components/`. Design reference (not code to copy) is in `docs/design/` (it may still describe the retired `crema` and `granate` themes).
- The React Compiler is not enabled.

## Conventions

- UI text and article content are written in English. Code comments are in English. The internal theme names (`glaciar`, `glaciar-hondo`) stay as they are; the theme switch shows icons, not names. The old `crema` and `granate` themes were removed.
- TypeScript is configured with `verbatimModuleSyntax` (type-only imports need `import type`) and `erasableSyntaxOnly` (no `enum`, namespaces or constructor parameter properties). Unused locals and parameters fail the build.

## How we work

- I'm a junior designer and programmer: explain each change in 2–3 sentences.
- Propose a plan before touching more than one file.
- Never commit, push, or install dependencies without asking me first.
- Mandatory accessibility: all animations must respect `prefers-reduced-motion`.

`README.md` is still the unmodified Vite template and does not describe this project.
