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

Single-page client app: React 19, TypeScript, Vite and Tailwind CSS v4. It is still at the starter stage: `src/main.tsx` mounts `src/App.tsx`, which is a placeholder counter screen to confirm the toolchain works. There is no routing, state library, backend or persistence yet.

- Tailwind v4 is wired through the `@tailwindcss/vite` plugin and `@import 'tailwindcss'` in `src/index.css`. There is no `tailwind.config.js`; theme customization goes in CSS (`@theme`).
- `src/App.css` and the images in `src/assets/` are not imported by the current code.
- The React Compiler is not enabled.

## Conventions

- UI text is written in Spanish.
- TypeScript is configured with `verbatimModuleSyntax` (type-only imports need `import type`) and `erasableSyntaxOnly` (no `enum`, namespaces or constructor parameter properties). Unused locals and parameters fail the build.

## How we work

- I'm a junior designer and programmer: explain each change in 2–3 sentences.
- Propose a plan before touching more than one file.
- Never commit, push, or install dependencies without asking me first.
- Mandatory accessibility: all animations must respect `prefers-reduced-motion`.

`README.md` is still the unmodified Vite template and does not describe this project.
