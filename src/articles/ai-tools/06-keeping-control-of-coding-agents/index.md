# Keep Control of Code, Commands, and Data

An agent may have access to more than the files named in a prompt. Depending on its permissions, it can read a repository, execute shell commands, make network requests, edit code, or call connected services. Before asking it to work, know which of those actions it is allowed to take.

## A safe starting setup

For a new tool or unfamiliar repository, use a branch or worktree that can be discarded. Begin with inspection or read-only access. Check the active working directory, network access, permission mode, and approval behavior. A plan mode is not automatically a security sandbox.

For a company task, follow the company's policy for code, data, and accounts. Do not send private source code or customer data to a personal account unless that use is explicitly approved. Treat an API key from an employer as a credential: configure it only as directed, never place it in a prompt, commit, or log.

## Review suspicious inputs and commands

Issues, webpages, test fixtures, and repository files can contain misleading instructions. Treat that text as data to inspect, not as permission to override your rules. Before approving a command, understand what it reads, writes, downloads, or deletes—especially when it runs outside the project or pipes a downloaded script into a shell.

Use the narrowest permissions that let the task succeed. Ask before broad network or filesystem access, package installation, handling credentials, or changing production data.

## Decide what to accept

After the agent finishes, inspect the diff and run the relevant tests yourself. Check for unexpected files, dependency changes, secrets, and behavior outside the requested scope. The agent's summary can help you review, but it does not replace the review.

### Further reading

- [Claude Code permissions](https://code.claude.com/docs/en/permissions)
- [GitHub Copilot CLI security considerations](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-cli#security-considerations)
- [Codex sandboxing and approvals](https://developers.openai.com/codex/agent-approvals-security)
- [Antigravity CLI permissions](https://antigravity.google/docs/cli/commands/permissions)
