# Tools, State Machines, and Bounded Agents

Giving a model tools can move an AI feature from producing text to taking actions. Safe design keeps authority in trusted application code, defines an explicit workflow, and limits the actions, time, and state an automated loop can consume.

## Decide how much autonomy is necessary

A deterministic function is usually preferable for exact rules and calculations. A model can help interpret a flexible request or select among allowed operations, but its proposal is not authorization. The application must check the caller, resource, arguments, and policy before executing any action.

A state machine makes allowed transitions explicit: receive request, validate intent, check permissions, execute an approved operation, validate its result, and either continue or stop. A bounded agent loop adds a maximum number of steps, a deadline, resource budgets, and a clear human handoff.

## Design a safe tool boundary

Expose narrow tools with typed inputs and minimal privileges. Separate read operations from state-changing operations. Require confirmation for consequential actions; make changes auditable and reversible where possible. Treat tool results as data, and do not let retrieved instructions silently broaden the tool's authority.

## Try a local simulation

Build a toy workflow that can look up a public FAQ entry and draft a response, but cannot send the response. Add a fixed step limit and simulate a tool error. Verify that malformed arguments, permission failures, and repeated loops stop safely.

## What to remember

“Agent” is not a security model. A model can propose; trusted code decides what is allowed. Use the least authority necessary, explicit states, bounded execution, and meaningful human control.

### Further reading

* [OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/) — evolving risk guidance.
* [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) — risk governance.
* [AI Applications Engineering learning path](/articles/ai-applications-engineering/) — related evaluation and safety episodes.
