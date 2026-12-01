# Give a Coding Agent a Task It Can Finish

“Make this code better” has no boundary and no finish line. An agent can spend its whole budget refactoring something you did not want changed. A useful request tells it what outcome matters, what it may touch, and how you will know the work is done.

## Turn a bug report into a testable task

Suppose a preference panel overflows on a 375-pixel-wide screen. A bounded request might be:

> On the settings page, prevent preference rows from overflowing at 375px. Keep the current desktop layout and shared design tokens. First identify the component and propose the smallest fix; then make the change and add or update a focused responsive test if this project has one. Run the relevant test. Do not change unrelated copy or dependencies. Report the files changed and any checks you could not run.

This gives the agent a user-visible goal, a scope, constraints, a first investigation step, and an observable check. It also makes an unrelated redesign visibly out of scope.

## Let investigation earn permission to edit

For unfamiliar code, ask the agent to find the relevant component and explain the current behavior before asking it to change anything. Check that explanation against the repository. If it has the wrong file or a mistaken diagnosis, correct course before it writes a patch.

For a small, familiar change, this separate round may be unnecessary. Use more checkpoints when the task has broad impact, unclear requirements, or costly failure.

## Keep the loop small

Ask for one coherent change, inspect the diff, run the focused check, and then decide whether to continue. When a test fails, give the exact failure and ask for a targeted correction; do not broaden the request to “fix all issues.”

The prompt does not replace engineering judgment. It gives you a contract against which to judge the result.

### Further reading

- [GitHub Copilot CLI: interactive and plan modes](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-cli)
- [Codex CLI](https://developers.openai.com/codex/cli/)
- [Claude Code overview](https://code.claude.com/docs/en/overview)
- [Antigravity CLI](https://antigravity.google/product/antigravity-cli)
