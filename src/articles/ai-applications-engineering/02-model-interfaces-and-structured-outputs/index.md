# Model Interfaces and Structured Outputs

A model endpoint is an unreliable external dependency whose response may be incomplete, malformed, slow, or semantically wrong. A clear application interface, schema validation, bounded retries, and explicit error behavior turn that uncertainty into something the rest of a product can handle.

## Treat the model call as a boundary

Define what the caller sends: task, permitted context, output schema, deadline, and model version where available. Define what the application receives: validated data, usage metadata, and a status that distinguishes success from refusal, timeout, provider failure, and invalid output.

Structured-output features can encourage a model to return JSON matching a schema, but they do not prove the values are true or appropriate. Validate types, required fields, ranges, and cross-field rules in application code. If validation fails, choose an intentional response—retry once within a budget, ask the user to clarify, or fall back.

## Prompts are part of the interface, not the guardrail

Version prompts and test them like other behavior-changing inputs. Keep policy enforcement and authorization outside the prompt. A sentence asking a model to “never disclose private data” cannot replace code that scopes retrieval to the authenticated user.

## A small exercise

For a summarization feature, request a result with `summary` and `open_questions` fields. Test valid output, missing fields, wrong types, extra text, timeout, and an empty source document. Record what the UI displays for each status. Use synthetic text and avoid sending private data to a service without authorization.

## What to remember

A schema constrains shape, not truth. Model output remains untrusted input. Keep the model behind a typed, versioned boundary and make failures visible instead of turning invalid output into a success-shaped fallback.

### Further reading

* [Full Stack Deep Learning](https://fullstackdeeplearning.com/) — production ML application lifecycle.
* [Rules of Machine Learning](https://developers.google.com/machine-learning/guides/rules-of-ml) — practical product engineering.
* [AI Applications Engineering learning path](/articles/ai-applications-engineering/) — full sequence and capstone.
