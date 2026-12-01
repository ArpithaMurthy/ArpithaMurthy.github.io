# AI Coding Agents: A Practical Guide to Claude Code, Copilot, Codex, and Antigravity

The same task—“find why this page overflows on a phone, fix it, and add a test”—can be given to four terminal agents. The useful question is not which one sounds most confident. It is which one can work in your repository, under your account and permissions, and leave you with a change you can verify.

This guide compares Claude Code, GitHub Copilot CLI, OpenAI Codex CLI, and Google Antigravity CLI (`agy`). The tools overlap, but they are not interchangeable products, and account access is not the same as API access.

## What is actually different?

- **Claude Code** is a repository-aware coding agent available from the terminal and other surfaces. Its terminal workflow can be extended with project instructions, skills, hooks, and tools.
- **Copilot CLI** brings interactive and programmatic coding-agent sessions into a product closely connected to GitHub. Its distinct advantage is the path from local terminal work into repositories, issues, and pull requests.
- **Codex CLI** works with a local repository and exposes choices for model, reasoning, permissions, and command execution. It also supports scripted work and separate review workflows.
- **Antigravity CLI (`agy`)** is the terminal surface of Google's Antigravity agent platform. It emphasizes configurable agents, subagents, and access to Google and, depending on plan, partner models. The Antigravity app and IDE are related products, not CLI aliases.

These are useful starting distinctions, not permanent rankings. Model availability, agent features, and limits change. For an apples-to-apples choice, compare how each tool handles the same task and repository.

## A practical route through the guide

1. [Four agents, four working styles](/articles/four-cli-coding-agents/) — Compare the workflow boundaries and choose what to try.
2. [What can you do with free plans?](/articles/cli-agent-free-and-paid-plans/) — Check account access, usage limits, and separate API billing.
3. [Give an agent a task it can finish](/articles/giving-coding-agents-good-tasks/) — Make a request small enough to test and review.
4. [Teach an agent your repository](/articles/teaching-agents-your-repository/) — Provide conventions and context without a giant prompt.
5. [Extend an agent deliberately](/articles/extending-cli-coding-agents/) — Decide when skills, tools, or subagents solve a real recurring problem.
6. [Keep control of code and data](/articles/keeping-control-of-coding-agents/) — Set boundaries and treat generated changes as untrusted until checked.
7. [Practice toward expertise](/articles/practicing-with-coding-agents/) — Compare tools on a controlled task and build judgment.

<div class="article-diagram">
  <img src="/images/diagrams/coding-agent-workflow-reference.svg" alt="A reviewable coding-agent workflow: define the task, inspect and plan, make a small change, run checks, review the diff, and decide whether to accept it.">
</div>

## Start without buying four subscriptions

Pick one tool you already have access to and use it on a small, reversible task. Learn its permissions and how to inspect its diff. If you have a reason to compare another, repeat the same task from the same clean Git state and track the corrections, time, tests, and cost—not just the first response.

The [free-versus-paid article](/articles/cli-agent-free-and-paid-plans/) is a dated snapshot, not an evergreen price list. Read the official vendor pages linked there before subscribing; a plan that includes a chat or desktop app may not include CLI access, API calls, cloud execution, or a particular model.

## What expertise means here

It is not memorizing slash commands or trusting the agent to “own” the task. It is knowing how to provide repository context, constrain work, identify a weak result, and prove that the patch meets the requirement. The later chapters focus on those skills because they outlast this month's model list.
