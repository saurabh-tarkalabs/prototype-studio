# Build: turn the approved screens into a clickable prototype

Work inside the project folder and follow its `CLAUDE.md`. The approved brief and design are the spec.

## 1. Plan and build: `build`

1. Read `docs/ui-kit.md`. Write a short plan in `docs/plans/YYYY-MM-DD-prototype.md`: ordered steps, the
   files each touches, the kit components each screen uses, and how to check it.
2. **Invoke the `frontend-design:frontend-design` skill** to turn the approved screens into code. The
   approved design is fixed: use the skill for quality and detail, not for a new look.
3. Add any ready-made screens the design starts from, following "Adding one" in `docs/ui-kit.md`. Do this
   before other changes, because it resets the kit's files.
4. Put the approved colours, fonts and corner radius in `src/index.css`. Install fonts as `@fontsource`
   packages and remove the template's default font if it isn't used.
5. Build one page per screen in `src/pages/`, with its route from `design/screens.json` in `src/App.tsx`.
   Replace the start page, and set the page title in `index.html`.
6. Make the whole workflow clickable from start to finish. An action must have a visible result: a
   status changes, an item moves, a message appears. Share that state between screens. Refreshing the
   page may reset it.
7. Leave no dead buttons. Remove a control, or make it say it isn't part of this prototype.
8. Make it work with a keyboard, at phone width and on a laptop, with readable contrast.
9. Run `npm run lint`, then `complete <project-folder> build`, which also runs the build.

## 2. Check it yourself

Run `npm run preview` in the background. It serves the exact build that will be published. In a browser:

- Compare every screen with its file in `design/`, side by side if you can, and fix differences.
- Check every control is a kit component, or a custom one the analyst was told about.
- Click through every workflow step and exception in the brief.
- Check there are no errors in the browser console.
- Check phone width.

After any fix, run `complete <project-folder> build` again. If you have no browser tool, tell the
analyst exactly which of these checks you couldn't do.

## 3. Let the analyst try it: `review`

1. Give them the preview link and the workflow as a short list of things to click.
2. Make their changes, rebuild and show them again. Go back to `canvas` if the layout changes.
3. When they clearly approve, run `complete <project-folder> review` and stop the preview.
