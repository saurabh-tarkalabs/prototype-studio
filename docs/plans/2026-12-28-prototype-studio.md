# Prototype Studio implementation plan

**Goal:** Build the plugin described in `2026-12-28-prototype-studio-design.md`.

**Tech stack:** Node 22+ standard library, `node:test`, React, Vite, Tailwind, shadcn/ui, firebase-tools 16.

Paths are relative to `plugins/prototype-studio/` unless they start with `/` (the repository root).

- [x] **1. Template.** `template/`: Vite React app with Tailwind, shadcn/ui, routing, `firebase.json`,
  `CLAUDE.md`. Check: `npm run build` and `npm run lint` pass.
- [x] **2. Skill log.** `scripts/log-skill.mjs` (hook), `scripts/lib/skill-log.mjs`, `hooks/hooks.json`.
  Check: `tests/skill-log.test.mjs`.
- [x] **3. Gates.** `scripts/lib/project.mjs` (state file), `scripts/lib/steps.mjs` (rules).
  Check: `tests/steps.test.mjs`.
- [x] **4. Deploy.** `scripts/lib/firebase.mjs` (CLI wrapper), `scripts/lib/deploy.mjs` (flow).
  Check: `tests/deploy.test.mjs`, using a fake Firebase.
- [x] **5. Command line.** `scripts/studio.mjs`: `doctor`, `init`, `status`, `complete`, `deploy`.
  Check: `tests/studio.test.mjs`.
- [x] **6. Skill.** `skills/prototype/SKILL.md` and `references/`. Check: `claude plugin validate`.
- [x] **7. Marketplace.** `/.claude-plugin/marketplace.json`, `/README.md`, `/ANALYST_PROMPT.md`.
  Check: install into a throwaway configuration.
- [ ] **8. Pilot.** One real run through `/design` and Firebase, by a person.
