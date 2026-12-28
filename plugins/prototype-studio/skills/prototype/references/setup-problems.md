# Setup problems

## `frontend-design:frontend-design` is missing

Run these, then ask the analyst to type `/reload-plugins`:

```bash
claude plugin marketplace add anthropics/claude-plugins-official
```

```bash
claude plugin install frontend-design@claude-plugins-official
```

If `claude` isn't found, use `npx -y @anthropic-ai/claude-code` in its place.

## `design` (Claude Design) is missing

Check in this order:

1. **Claude Code is too old.** It needs 2.1.265 or later. In a terminal: `claude update`. In the desktop
   app: update the app. Then start a new session.
2. **Not signed in with a Claude account.** API keys, Bedrock, Vertex and similar don't have it. The
   analyst types `/login` and signs in to a paid Claude plan.
3. **The organisation turned it off.** On Team and Enterprise plans, an Owner turns on Artifacts and the
   Design template at https://claude.ai/admin-settings/artifacts.

The old claude.ai/design website has closed. Ignore guides that send people there.
