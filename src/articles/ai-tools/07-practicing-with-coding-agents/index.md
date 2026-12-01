# Practice Toward Expertise with Coding Agents

To find out whether an agent helps, compare it with your own work—not with a polished demo. Use a task whose expected change you can judge, and keep the starting conditions the same.

## Run a small, fair trial

1. Choose a repository you are allowed to use and a bug with a known reproduction.
2. Write acceptance criteria and identify the focused test before opening an agent.
3. Start each trial from the same clean Git branch. Give the same task and constraints to one tool at a time.
4. Inspect the diff, run the test, and record what the agent missed or changed unnecessarily.
5. If comparing another tool, reset to the same starting point rather than letting it inherit the first tool's solution.

Do not begin with a production incident, an open-ended rewrite, or code you cannot review. A small bug teaches more if you can explain why the fix works.

## Keep a short record

For each trial, note:

| Measure | What to record |
|---|---|
| Correctness | Did the change meet the criteria and pass the relevant test? |
| Review effort | What did you need to rewrite, verify, or reject? |
| Scope | Were unrelated files or dependencies changed? |
| Safety | Did it stay within permissions and surface uncertainty? |
| Cost | Time spent, plan quota consumed, or API cost. |

After a few trials, you will know whether a paid plan or extension solves a real problem for you. Expertise is the ability to choose the right task and check the result, not the number of tools you have installed.

### Further reading

- [GitHub Copilot CLI](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-cli)
- [Claude Code overview](https://code.claude.com/docs/en/overview)
- [Codex CLI](https://developers.openai.com/codex/cli/)
- [Antigravity CLI](https://antigravity.google/product/antigravity-cli)
