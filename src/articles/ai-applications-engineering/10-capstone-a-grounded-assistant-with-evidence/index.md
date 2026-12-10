# Capstone: A Grounded Assistant with Evidence

A useful information assistant should distinguish what its sources support from what they do not. This capstone combines retrieval, model interaction, application security, evaluation, interface design, and operations in a small project over public or synthetic documents.

## Specify a narrow task

Choose a collection of public, appropriately licensed material and a clear audience. Define which questions the assistant can answer, how it should cite evidence, and when it must abstain or direct the user elsewhere. Include privacy, retention, and accessibility requirements.

## Build the smallest complete path

Create ingestion and retrieval, then scope access in trusted code. Send only relevant evidence to the model. Validate the response shape, show sources, and provide correction or fallback controls. The model must not expand its own permissions or perform consequential actions.

Create a small evaluation set with answerable, unanswerable, ambiguous, and conflicting-source cases. Compare the AI workflow with a search-only or manual baseline. Measure retrieval and answer quality separately, inspect failures, and record latency and cost.

## Test the failure paths

Include missing evidence, stale documents, a timeout, malformed output, and a harmless document containing misleading instructions. Confirm that access controls still apply and that users can tell when evidence is insufficient. Keep the work in a local or private environment that you control.

## What to deliver

Publish a diagram, task specification, evaluation method, sample failures, known limitations, operating signals, and a feature-disable plan. The capstone succeeds when the whole workflow is understandable and testable—not when the assistant always answers.

### Further reading

* [Full Stack Deep Learning](https://fullstackdeeplearning.com/) — end-to-end AI product practice.
* [OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/) — security review prompts.
* [AI Applications Engineering learning path](/articles/ai-applications-engineering/) — the complete series roadmap.
