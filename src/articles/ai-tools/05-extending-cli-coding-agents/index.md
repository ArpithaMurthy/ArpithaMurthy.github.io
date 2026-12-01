# Extend an Agent Only When the Workflow Needs It

An agent that can call a database or shell command can do more—but every added capability creates another way to make a mistake. Before installing a plugin or connecting an MCP server, name the repeated task it is meant to improve.

## Know the extension you are adding

- **A skill** supplies reusable instructions and resources for a task, such as the team's release-note format.
- **An MCP server** exposes tools or data, such as a read-only issue tracker search.
- **A hook** runs at a defined point in a workflow, such as formatting after a file edit.
- **A subagent** hands a bounded piece of work to another agent, such as independently locating relevant tests.
- **Automation** starts work on a schedule or event, sometimes without a person present to approve each step.

Vendors use some of these concepts differently. Check whether a feature is supported in the exact CLI surface and account you use.

## Example: release notes

A release-note helper may need to read merged pull requests, group them by user impact, and draft text in a known format. It should not need production credentials or permission to publish the release. Start by running it manually on one previous release; compare its draft with the release notes a person approved.

Only add an integration if the manual workflow shows a real gap. Give it the smallest access needed, test an awkward case, and record what must still be reviewed by a person.

Parallel agents are useful when their tasks do not overlap—for example, one investigates test coverage while another checks a documented API contract. Ask for bounded findings, then reconcile them yourself. Multiple agents editing the same files at once usually add coordination rather than remove it.

### Further reading

- [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [GitHub Copilot agent skills](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)
- [Codex CLI](https://developers.openai.com/codex/cli/)
- [Antigravity CLI features](https://antigravity.google/product/antigravity-cli)
