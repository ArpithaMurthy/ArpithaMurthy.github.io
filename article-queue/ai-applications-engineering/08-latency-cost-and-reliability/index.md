# Latency, Cost, and Reliability

An AI feature is only useful if it responds within the user's workflow, stays within a sustainable budget, and degrades safely when dependencies fail. Measure the complete request path and design explicit limits before optimizing individual model calls.

## Budget the whole interaction

A request may include authentication, retrieval, prompt construction, model inference, output validation, and UI rendering. Set a deadline for the end-to-end task and allocate time to each step. Measure typical and tail latency; a fast average can conceal a frustrating slow minority.

Cost depends on model choice, input and output size, retries, concurrency, and volume. Establish quotas and budgets. Caching or batching may help, but can introduce stale data, privacy risks, or delayed responses. Test each optimization against task quality.

## Design for unavailable dependencies

Bound retries and use backoff where appropriate; retries increase load and may repeat an effect. Return a clear status when a model provider is unavailable. Offer a deterministic or human fallback for tasks where it is useful, and disable the feature if its behavior is degraded.

## Run a small measurement

Measure a representative local workflow across retrieval, model response, and validation. Record latency, token or request usage, and task quality. Simulate a timeout in a test environment and verify that the interface explains the delay without duplicating a consequential action.

## What to remember

Optimize the user's task, not just a model metric. Keep cost, latency, and quality visible together; set bounded budgets; and make failure a first-class product state.

### Further reading

* [Designing Machine Learning Systems](https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/) — Chip Huyen.
* [Google SRE books](https://sre.google/books/) — reliability and capacity practices.
* [AI Applications Engineering learning path](/articles/ai-applications-engineering/) — full curriculum.
