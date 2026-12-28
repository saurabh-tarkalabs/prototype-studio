# Engineering guidelines

These rules apply to every change to code, tests, scripts, config or schemas, in any language.
If a rule conflicts with a project's established conventions, follow the project and say so.

## Workflow: brainstorm, spec, plan, build

Uses the [Superpowers](https://github.com/obra/superpowers) plugin. If it isn't installed, follow the
same steps by hand.

1. **Brainstorm** (`superpowers:brainstorming`). Clarify the goal, constraints and success criteria.
   Compare approaches and recommend one.
2. **Write the spec**: `docs/plans/YYYY-MM-DD-<topic>-design.md`. Cover the problem, what is in and out
   of scope, the chosen approach and why, and how we will know it works.
3. **Get the spec approved.** Write no code before a person approves it.
4. **Write the implementation plan** (`superpowers:writing-plans`): `docs/plans/YYYY-MM-DD-<topic>.md`.
   List small, ordered steps, each with the files it touches and how to check it.
5. **Build and verify.** Follow the plan step by step. Run the tests and report the real results before
   calling anything done.

Scale this to the change: a small fix needs a spec of a few lines, not a long document.

Skip the workflow for questions, research, reviews and documentation, for running existing commands
(tests, builds, deploys), and for carrying out a plan that is already approved.

## Coding principles

### 1. KISS: keep it simple

- Write the simplest code that solves the problem in front of you.
- Add no features, options or abstractions that nobody asked for.
- Prefer what the language, framework or codebase already provides over a new dependency.

### 2. DRY: don't repeat yourself

- Keep each business rule, constant and piece of knowledge in one place.
- Look for existing code to reuse before writing new code.
- Leave code apart if it only looks alike but would change for different reasons.

### 3. Clean Code (Robert C. Martin, "Uncle Bob")

These are the essentials. If the `clean-code` skill is installed, use it for the full rule set. Its
examples are in Java, so follow the project's own language and style where they differ.

- **Names:** reveal intent, and be searchable and pronounceable. Use nouns for classes and verbs for
  functions. Use one word per concept. Replace magic numbers with named constants.
- **Functions:** keep them small, with one job, one level of abstraction and few arguments. Avoid
  boolean flag arguments and hidden side effects. A function either changes something or returns
  information, not both.
- **Comments:** explain why, and let the code show what. Delete commented-out code and outdated comments.
- **Formatting:** use the project's formatter. Keep related code close together.
- **Error handling:** fail with a clear message that gives context. Never swallow errors silently. Avoid
  returning or passing null where the language offers something better.
- **Objects and data:** hide internal details. Don't reach through one object to get at another
  (`a.b().c().d()`).
- **Boundaries:** wrap third-party code when that keeps its details from spreading through the codebase.
- **Classes and modules:** give each one a single reason to change. Keep them cohesive and loosely
  coupled, and pass dependencies in.
- **Tests:** keep them fast, independent, repeatable and readable, with one concept per test. Cover edge
  cases and failures. Hold test code to the same standard as production code.
- **Simple design:** in order, the code passes its tests, shows its intent, has no duplication, and has
  as few parts as possible.

### 4. Karpathy's guidelines

Based on [Andrej Karpathy's observations](https://x.com/karpathy/status/2015883857489522876) on common
AI coding mistakes.

- **Think before coding.** State assumptions. If a request is unclear, ask instead of guessing.
- **Simplicity first.** See KISS above.
- **Make surgical changes.** Change only what the task needs and match the existing style. Mention
  unrelated problems, but don't fix them unasked.
- **Work towards a checkable goal.** For a bug, write a test that reproduces it, then make it pass. For
  a refactor, make sure tests pass before and after.
