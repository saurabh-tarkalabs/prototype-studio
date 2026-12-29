# Prompt to share with analysts

**Before you start:** a paid Claude plan, the latest Claude Code, and a personal Google account.
Open Claude Code in an empty folder for your prototypes, then paste this:

```text
Set up Prototype Studio for me. I'm a business analyst, not a developer, so run the commands yourself and explain anything I need to do in plain words.

1. Check that Node.js 22 or later is installed. If it isn't, send me to https://nodejs.org to install the LTS version, and wait for me.
2. Run these one at a time. If "claude" isn't found, use "npx -y @anthropic-ai/claude-code" in its place.
   claude plugin marketplace add anthropics/claude-plugins-official
   claude plugin install frontend-design@claude-plugins-official
   claude plugin marketplace add saurabh-tarkalabs/prototype-studio
   claude plugin install prototype-studio@prototype-studio
   If a marketplace or plugin is already there, carry on.
3. Get the latest version:
   claude plugin marketplace update prototype-studio
   claude plugin update prototype-studio@prototype-studio
4. Run "claude plugin list" and check that frontend-design is enabled, and that prototype-studio is enabled at version 0.2.0 or later.
5. Then tell me to close and reopen Claude Code in this folder, and type:
   /prototype-studio:prototype
```

For the next customer, open the same folder and type `/prototype-studio:prototype`.
To get a new version later, paste the prompt again.
