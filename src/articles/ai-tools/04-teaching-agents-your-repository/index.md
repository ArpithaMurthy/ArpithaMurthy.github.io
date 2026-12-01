# Teach an Agent How Your Repository Works

When an agent changes code, it needs project knowledge: where the behavior lives, how tests run, and which conventions are intentional. The first place to look is not a new AI configuration file. It is the repository's existing README, contribution guide, test scripts, and architecture notes.

## Put recurring facts where the tool can find them

Useful repository instructions answer questions the agent would otherwise ask repeatedly:

- Which command runs the focused tests and which command builds the project?
- Where do components, APIs, migrations, and fixtures live?
- Which local patterns should a change follow?
- Which generated or sensitive files should not be edited?
- What should be included in the final report?

Keep the instructions shorter than the source material they point to. A map to relevant files is often better than copying large chunks of documentation into every session.

## Do not assume one instruction file works everywhere

Claude Code documents `CLAUDE.md`; Codex reads `AGENTS.md`; Copilot supports repository custom instructions and skills; Antigravity CLI documents `AGENTS.md` and `GEMINI.md` context. Discovery and precedence vary by product and version. Check the current vendor docs before relying on a filename or folder.

If several tools need the same rules, maintain a concise shared guide and link to it from vendor-specific files where supported. Do not duplicate long instructions that will drift apart.

## Keep secrets out of context

Instruction files are committed, shared context—not a secure vault or an enforcement mechanism. Never put API keys, passwords, customer records, or production credentials in them. Use the actual access controls of the tool and the environment.

Add a rule only after a real task shows it is needed. Then verify that a later task follows it; an instruction that is ignored is not a control.

### Further reading

- [Claude Code memory and `CLAUDE.md`](https://code.claude.com/docs/en/memory)
- [Codex project instructions](https://developers.openai.com/codex/guides/agents-md/)
- [Copilot repository custom instructions](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions)
- [Antigravity CLI context files](https://antigravity.google/docs/cli/gcli-migration)
- [GitHub Copilot agent skills](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)
