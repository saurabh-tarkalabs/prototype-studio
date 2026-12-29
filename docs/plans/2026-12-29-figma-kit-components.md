# Figma kit components implementation plan

**Goal:** Build `2026-12-29-figma-kit-components-design.md`.

Paths are relative to `plugins/prototype-studio/` unless they start with `/` (the repository root).

- [x] **1. Components and font.** `template/src/components/ui/`, `template/src/index.css`,
  `template/package.json`. Check: `npm run build` and `npm run lint`.
- [x] **2. Guide.** `template/docs/ui-kit.md`. Check: `tests/ui-kit.test.mjs`.
- [x] **3. Ready-made screens.** Install `dashboard-01` in a throwaway project, and write down what it takes
  to make it work. Check: it builds and renders.
- [x] **4. Skill.** `skills/prototype/references/design.md`, `build.md`, `SKILL.md`, `template/CLAUDE.md`.
  Check: `claude plugin validate .`
- [x] **5. Release.** Version 0.2.0 in `.claude-plugin/plugin.json`, and `/README.md`.
