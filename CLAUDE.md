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

Single-page client app: React 19, TypeScript, Vite, Tailwind CSS v4 and `react-router`. `src/main.tsx` wraps `src/App.tsx` in a `BrowserRouter`. Routes: `/` (placeholder home, `src/pages/HomePlaceholder.tsx`) and `/proyectos/:slug` (`src/pages/ArticlePage.tsx`). There is no state library or backend; the only persistence is the theme choice in `localStorage` (key `tema`).

- Tailwind v4 is wired through the `@tailwindcss/vite` plugin and `@import 'tailwindcss'` in `src/index.css`. There is no `tailwind.config.js`.
- **Design tokens:** `src/styles/tokens.css` is the single source of every visual value (colors for the `crema` and `granate` themes, type, spacing, layout sizes, durations). Components never hardcode values; they read tokens with Tailwind's variable syntax, e.g. `gap-(--space-lg)`, `text-(length:--text-meta)`. `src/styles/animations.css` holds the demo keyframes. Under `prefers-reduced-motion` the motion tokens drop to 0.
- **Theme:** the `data-theme` attribute on `<html>` switches palettes. A small script in `index.html` sets it before first paint (saved choice, else system preference); `ThemeToggle` changes it.
- **Articles are data:** each article is a JSON file in `src/content/articles/`, registered by slug in `src/content/articles.ts`. It has a fixed hero (number, year, topic, title, subtitle, image) and an ordered `blocks` list of `text`, `figure` and `demo` blocks, drawn by `src/components/ArticleBlocks.tsx`. To add a new block type: extend the types in `articles.ts`, write one component, add a `case` in `ArticleBlocks`. Site name and contact are in `src/content/site.json`.
- One component per file in `src/components/`. Design reference (not code to copy) is in `docs/design/`.
- The React Compiler is not enabled.

## Conventions

- UI text and article content are written in English. Code comments are in english. The internal theme names (`crema`, `granate`) stay as they are; the button shows them as "Cream" and "Garnet".
- TypeScript is configured with `verbatimModuleSyntax` (type-only imports need `import type`) and `erasableSyntaxOnly` (no `enum`, namespaces or constructor parameter properties). Unused locals and parameters fail the build.

## How we work

- I'm a junior designer and programmer: explain each change in 2–3 sentences.
- Propose a plan before touching more than one file.
- Never commit, push, or install dependencies without asking me first.
- Mandatory accessibility: all animations must respect `prefers-reduced-motion`.

`README.md` is still the unmodified Vite template and does not describe this project.
