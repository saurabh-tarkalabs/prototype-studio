# Prototype Studio: design

Status: approved in chat on 2026-12-28 ("Build it"). This file records that design.

## Problem

Business analysts need to turn a customer conversation into a clickable prototype with a shareable
link, without knowing how to code, design or deploy.

## In scope

One Claude Code plugin with one skill that runs these stages in order:

| Step | Passes when |
|---|---|
| `brief` | `brief.md` has every section filled in and the analyst approved it |
| `direction` | The frontend-design skill was used and `design/direction.md` exists |
| `canvas` | Claude Design (`/design`) was used and its claude.ai link is recorded |
| `design` | The analyst approved the canvas and each screen is saved in `design/` |
| `build` | frontend-design was used again, a plan exists in `docs/plans/`, and the build succeeds |
| `review` | The analyst approved the running prototype |
| `deploy` | A new Firebase project in the analyst's own account serves the reviewed build |

Every generated prototype carries the team's engineering guidelines as its `CLAUDE.md`.

## Out of scope

Real logins, databases, backends, customer data, custom domains, deleting Firebase projects.

## Approach

- **Skill** holds the conversation. Details live in one reference file per stage.
- **Hook** logs each use of frontend-design and Claude Design. Claude cannot mark those steps done
  just by saying so.
- **`studio.mjs`** holds the gates, the build and the deploy. Node only, so it runs on macOS and Windows.
- **Template** is React, Vite, Tailwind and shadcn/ui, so analysts do not wait for scaffolding.

Rejected: a prompt with no plugin (steps get skipped), and a Firebase MCP server (it adds setup, and
the Firebase command-line tool already does everything needed).

## Limits

- The gates stop accidental skipping. They are not a security control.
- `/design` needs a paid Claude plan, a claude.ai sign-in and Claude Code 2.1.265 or later.
- Firebase sign-in and Firebase's terms must be completed by the analyst in a browser.
- The published link is public. Pages ask search engines not to index them.

## How we will know it works

1. Automated tests cover each gate, the hook and every deploy outcome.
2. The plugin passes `claude plugin validate` and installs from its marketplace.
3. A project created from the template builds and lints.
4. A pilot run by a person covers what tests cannot: `/design` and a real Firebase deploy.
