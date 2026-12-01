# Four Coding Agents, Four Working Styles

A useful comparison is not “Which model is smartest?” A CLI agent is a product wrapped around a model: it reads a repository, decides what tools to call, asks for permission, edits files, and reports what it did. The wrapper and workflow affect the result as much as the model name.

## Where each tool fits

**Claude Code** is a coding agent for terminal, IDE, desktop, and web workflows. In the terminal, it can read and modify a repository, run commands, and use project instructions, skills, hooks, or MCP tools. Access depends on the sign-in route: a qualifying Claude subscription, Console/API account, or supported organization provider.

**GitHub Copilot CLI** offers an interactive mode and a programmatic prompt mode. It is most distinctive when local work should connect to GitHub's repository and pull-request workflow. It is included in Copilot Free, but agent use is limited by the plan's AI-credit allowance.

**OpenAI Codex CLI** works against a local repository and can be used interactively, for scripted tasks, and for review. Its sandbox and approval settings let you control what it can access and when it must ask. CLI access through ChatGPT plans and API-key billing are separate routes.

**Google Antigravity CLI (`agy`)** is a terminal interface to the Antigravity agent platform, with support for background subagents and configurable extensions. Its free baseline and paid quotas differ; the older `gemini` CLI is a separate product with different intended accounts.

## Compare on one task

Choose a bug with a focused test and a small expected diff. Start each tool from a clean branch, give each the same task and acceptance criteria, and do not let one tool see another's answer. Compare:

- Did it identify the relevant code before editing?
- Did the patch satisfy the requirement without unrelated changes?
- Did the test actually catch the original problem?
- How much correction and review did you do?
- Did it respect permissions, and what did the task consume?

If GitHub integration is central to your work, start with Copilot CLI. If local terminal control is the priority, compare Claude Code and Codex. If you want to explore Google's agent ecosystem and parallel delegation, try Antigravity. These are reasons to try them, not guarantees that one will win.

### Further reading

- [Claude Code overview](https://code.claude.com/docs/en/overview)
- [GitHub Copilot CLI](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-cli)
- [Codex CLI](https://developers.openai.com/codex/cli/)
- [Antigravity CLI](https://antigravity.google/product/antigravity-cli)
- [Gemini CLI: current status and tool guide](https://github.com/google-gemini/gemini-cli)
