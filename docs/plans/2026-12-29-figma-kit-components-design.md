# Figma kit components: design

Status: approved in chat on 2026-12-29 ("Approve, build it").

## Problem

Prototypes should use the team's Figma kit,
[tl-Shadcn Sept 2026](https://www.figma.com/design/LRgMP2HzP1o4uWL2346Vtw/tl-Shadcn-Sept-2026?node-id=17455-139010).
The template already matches its style (Nova, neutral colours, 10px radius), but has 22 of its roughly
65 components, a different font, no ready-made screens, and nothing telling Claude to use them.

## In scope

- Every kit component in the template, and Inter as the default font.
- `docs/ui-kit.md` in each project: which component or ready-made screen to use for what.
- Design and build steps that require the kit. A custom component is allowed only with no kit match.
- A customer's brand changes colours, fonts and corner radius, not the components.

## Out of scope

- The kit's Pro Blocks. They look like licensed content and this repository is public.
- Reading Figma while a prototype is being made. Analysts may not have access.

## Approaches

1. **shadcn's official Nova code (chosen).** Same components and style as the kit, tested and accessible.
2. **Redraw each component from Figma.** Slower, and would drift from the code it was drawn from.
3. **Link to Figma from the skill.** Needs access for every analyst, and leaves the code to guesswork.

## How we will know it works

1. A test fails if the guide and the template's components differ.
2. The template builds and lints, and a ready-made screen installs into it and builds.
3. The components render correctly in a browser.
