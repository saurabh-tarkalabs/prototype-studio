@plugins/prototype-studio/template/docs/engineering-guidelines.md

## Project details

- **Purpose:** Claude Code plugin that takes a business analyst from customer use case to a live prototype.
- **Test:** `node --test plugins/prototype-studio/tests/*.test.mjs`
- **Validate:** `claude plugin validate .`
- **Template:** in `plugins/prototype-studio/template`, run `npm ci`, then `npm run build` and `npm run lint`
- **Project-specific rules:**
  - Scripts use only the Node standard library, and must run on macOS and Windows.
  - Raise `version` in `plugin.json` with every release, or analysts won't receive the update.
