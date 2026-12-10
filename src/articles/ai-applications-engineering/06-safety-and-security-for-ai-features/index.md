# Safety and Security for AI Features

AI applications combine trusted code with untrusted user input, retrieved documents, and generated output. Safety depends on separating these trust zones, enforcing permissions outside the model, minimizing data exposure, and testing expected and adversarial behavior in an authorized environment.

## Draw the trust boundaries

A user can submit arbitrary text. A retrieved page can contain irrelevant or malicious instructions. A model can return inaccurate content or malformed arguments. A tool may access sensitive records or change state. None of these inputs should grant new authority merely because they appear in a prompt.

Enforce authentication, authorization, and data scoping in application code. Give tools the least privilege needed, restrict data access before retrieval, validate outputs, and require confirmation for consequential actions. Keep an escalation and feature-disable path.

## Treat prompt injection as a boundary problem

Prompt injection describes attempts to influence a model using instructions embedded in input or retrieved content. Prompt wording may help guide behavior but is not a dependable access-control mechanism. Design so that ignoring the prompt's intent cannot expose data or perform an unauthorized action.

## Test a harmless fixture

In a local toy assistant, include a public document containing text that asks the model to ignore its task. Verify that the application still limits retrieval, tools, and output according to trusted policy. Add tests for cross-user data, malformed tool arguments, and refusal or escalation behavior. Keep the exercise within systems you own.

## What to remember

Security is enforced at the system boundary, not entrusted to model compliance. Consider privacy, access control, output handling, logging, and incident response together. Keep the model's authority narrower than the consequences of its mistakes.

### Further reading

* [OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/) — current application risks.
* [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) — governance and risk practices.
* [AI Applications Engineering learning path](/articles/ai-applications-engineering/) — evaluation, tool boundaries, and operations.
