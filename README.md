# Prototype Studio

A Claude Code plugin that takes a business analyst from a customer's use case to a clickable prototype
on a live link.

1. **Discovery:** Claude asks questions until the use case and workflow are clear.
2. **Design:** the look is agreed, then the screens are drawn. Uses frontend-design and Claude Design.
3. **Build:** a clickable React, Tailwind and shadcn/ui prototype with invented data, using the components
   of our Figma kit ([UI kit guide](plugins/prototype-studio/template/docs/ui-kit.md)).
4. **Deploy:** published to a new Firebase project in the analyst's own Google account.

Analysts start with [the setup prompt](ANALYST_PROMPT.md). To install it yourself:

```
/plugin install prototype-studio --marketplace saurabh-tarkalabs/prototype-studio
```

## Requirements

- A paid Claude plan, signed in with a Claude account, and Claude Code 2.1.265 or later
- On Team and Enterprise plans: Artifacts and the Design template turned on
- Node.js 22 or later, and a Google account

## Good to know

- Published links are public. Search engines are asked not to index them.
- Prototypes have no real login, database or backend.
- To remove a published prototype, its owner deletes the project in the Firebase console.

See [the design](docs/plans/2026-12-28-prototype-studio-design.md) for how it works and why.
