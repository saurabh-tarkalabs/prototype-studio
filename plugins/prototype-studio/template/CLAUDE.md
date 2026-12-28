@docs/engineering-guidelines.md

## Project details

- **Purpose:** clickable customer prototype described in `brief.md`. No real login, database or backend.
- **Run:** `npm run dev`
- **Check:** `npm run build` (includes type checking)
- **Lint:** `npm run lint`
- **Project-specific rules:**
  - The approved `brief.md` and `design/` together are the spec. Do not write a second one.
  - Write the implementation plan in `docs/plans/` before writing code.
  - Prototype Studio (`/prototype-studio:prototype`) controls the steps. Do not edit `.studio/state.json`.
  - Use invented data only. Keep it in `src/data/`. Never use real people, accounts or secrets.
  - Reuse the shadcn/ui components in `src/components/ui/` and the colour tokens in `src/index.css`.
