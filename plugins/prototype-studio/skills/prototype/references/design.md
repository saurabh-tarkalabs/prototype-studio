# Design: agree the look, then draw the screens

Read `docs/ui-kit.md` in the project folder first. The kit decides the components. The analyst and their
customer decide the colours, fonts, corners and layout.

## 1. Ask about the look

One question at a time, skipping anything already answered:

1. Does the customer have a brand guide, website, logo or existing product to match?
2. Which colours must be used or avoided?
3. Is there a required font?
4. Do they want a particular layout, such as a sidebar, cards, tables or a board?
5. What should it feel like, and is there a product they admire?

If they share a website, look at it and tell them the colours and fonts you found before using them.
"No preference" is fine: you will show options.

## 2. Set the direction: `direction`

1. **Invoke the `frontend-design:frontend-design` skill** with the brief and their answers.
   Tell it the UI kit is fixed. The customer's brand and the kit always beat that skill's own
   preferences. For daily work tools, put clarity and readability ahead of decoration.
2. Write `design/direction.md`: colours with hex values, fonts, spacing, corner style, the ready-made
   screen each key screen starts from, if any, and one sentence on the feeling. With no brand to follow,
   describe **three clearly different** options. The first is the kit's default look. The other two change
   its colours, fonts, corners and layout, and keep its components.
3. Run `complete <project-folder> direction`.

## 3. Draw the screens: `canvas`

1. **Invoke the `design` skill** (Claude Design) with the direction, and the users, workflow and data
   from the brief. Include the kit's default look and rules from `docs/ui-kit.md`, and name the kit
   components each screen uses, because it can't see the kit. If you can't invoke it yourself, give the
   analyst one complete line starting with `/design` to paste, and wait.
2. What to ask it for:
   - **Brand known:** every key screen in the workflow, in order, using invented data.
   - **No brand:** the same key screen in each of the three options. Once the analyst picks or mixes,
     update `design/direction.md` to the choice and draw every key screen in it on the same canvas.
3. Include the important exceptions from the brief, such as an empty list or a rejection.
4. Check the drawn screens use kit components. Fix any that don't, unless the kit has nothing that fits.
5. Run `complete <project-folder> canvas --url <link>` with the link to the canvas.

The canvas is private to the analyst's Claude account until they share it.

## 4. Get approval: `design`

1. Give them the link. Say they can edit directly on it in a desktop browser, or tell you what to change.
2. Walk through it against the brief's workflow, one step at a time.
3. Update the canvas and repeat until they clearly approve every screen.
4. Read the canvas again, so their own edits are included. Save each screen in `design/` as HTML, or as
   PNG if its source isn't available.
5. Write `design/screens.json`: `[{"name": "Claim inbox", "file": "claim-inbox.html", "route": "/claims"}]`
6. Run `complete <project-folder> design`.
