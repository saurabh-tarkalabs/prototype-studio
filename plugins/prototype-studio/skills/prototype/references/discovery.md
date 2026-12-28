# Discovery: question until it's clear

Goal: a `brief.md` clear enough that a stranger could draw every screen without asking anything.

## How to ask

- Start open: "Who is the customer, and what do they want to be able to do?" Accept pasted notes,
  transcripts or documents, and pull out what they already answer.
- Ask **one question at a time**. Offer 2 to 4 likely answers when that makes it easier to reply.
- Use plain business language. Never ask about technology.
- Keep going until every item below passes its test. Don't stop because the analyst seems keen to move on.
- Every few questions, say in two or three lines what is settled and what is still open.

## Challenge weak answers

| If they say | Ask |
|---|---|
| "Users can manage orders" | "Walk me through one real order, from the moment it arrives." |
| "It should be easy" or "fast" | "How long does it take today, and what would the customer call good?" |
| "Everyone uses it" | "Who opens it first thing in the morning, and why?" |
| "The system handles it" | "Who notices when it goes wrong, and what do they do next?" |
| Two answers that conflict | Say what conflicts, and ask which is right. |
| A feature with no reason | "What goes wrong for the customer if we leave this out?" |

## What must be clear

These are the sections of `brief.md`. Each needs a `## ` heading with exactly this name.

| Section | It's clear when |
|---|---|
| `Customer` | You know the type of business, its size, and who asked for this |
| `Users` | Each role has a goal, how often they use it, and on what device |
| `Problem` | You can say what it costs today in time, money or errors |
| `Current process` | You can retell today's steps, including tools and handovers |
| `Workflow` | Each new step says who acts, what they see, what they do and what happens next |
| `Data` | You know the fields on each screen and can invent believable examples |
| `Exceptions` | You know what happens for rejections, missing information, delays and empty screens |
| `Success` | You know what the customer must see in the demo to say yes |
| `Out of scope` | You have listed what this prototype won't show |
| `Assumptions` | Anything the analyst doesn't know is listed here as something to ask the customer |

"I don't know" is a fine answer. Suggest a sensible assumption, and record it under `Assumptions` once
they agree.

## Finish

1. Write `brief.md`: short, specific, one page if possible. Number the workflow steps.
2. Show the analyst a summary with the workflow in full, and ask: "Is this what the customer needs?"
3. Fix and show it again until they say yes. Then run `complete <project-folder> brief`.
