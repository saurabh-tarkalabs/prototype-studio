# Deploy: publish it and hand over the link

## 1. Get a clear yes

Run `deploy <project-folder>` without an account. It publishes nothing. It tells you who is signed in.

- **Nobody signed in:** the analyst runs this in a terminal, then signs in with their personal Google
  account in the browser. Never do this for them or ask for a code or password.

  ```bash
  npx -y firebase-tools@16 login
  ```

- **Signed in:** ask one question that covers all of it, for example:

  > I'll create a new Firebase project in **name@example.com** and publish the prototype. Anyone with
  > the link can open it, and it contains only invented data. Shall I publish it?

If they want a different account, they run `npx -y firebase-tools@16 login:add` in a terminal.

## 2. Publish

After a yes, run `deploy <project-folder> --account <email>`. It creates the project, publishes the
reviewed build and checks that the live page matches it.

If it fails, tell the analyst the cause, fix it and run the same command again. It continues with the
same project. Common causes:

| Message mentions | What the analyst does |
|---|---|
| Terms of Service | Opens https://console.firebase.google.com/?forceCheckTos=true, accepts the terms, and tells you |
| Failed to create project | First-time accounts: opens https://console.cloud.google.com once and accepts the terms. Otherwise they may have reached their project limit and need to remove an old one |
| Authentication or credentials | Signs in again: `npx -y firebase-tools@16 login --reauth` |

Never accept terms, delete projects or turn on billing for them.

## 3. Hand over

Give them:

1. The live link, on its own line.
2. A demo script: the workflow in 5 to 8 clicks, with one sentence to say at each.
3. The questions for the customer from the brief's `Assumptions`.
4. A reminder that the link is public, and that asking you for a change will update the same link.
