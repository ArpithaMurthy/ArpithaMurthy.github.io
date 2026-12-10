# Reliability, Performance, and Observability

Users experience reliability as whether a service works for them when they need it, not whether a server process is running. Service-level objectives, latency distributions, and useful telemetry help teams connect system behavior to user impact and make informed trade-offs.

## Measure outcomes users notice

A service-level indicator is a measurement of an outcome, such as successful requests or latency. A service-level objective sets a target for that indicator over a period. An error budget represents the tolerated amount of failure implied by the target; it can guide decisions about feature work and reliability investment.

An average can hide slow requests. Percentiles describe the distribution: p95 latency is the threshold at or below which 95% of observed requests completed in the measured window. Always state the window, sample, and endpoint when comparing numbers.

## Connect symptoms to causes

Metrics show trends and aggregate behavior. Logs record events with context. Traces follow a request across components. Together they help answer different questions, but only when timestamps and correlation identifiers are useful and sensitive data is handled responsibly.

Overload can create a feedback loop: queues grow, requests time out, clients retry, and additional work makes the service slower. Bounded queues, deadlines, backpressure, load shedding, and graceful degradation can protect the system and preserve a useful core experience.

## Try it locally

Instrument a small endpoint with request counts and latency. Generate a controlled workload and compare average and tail latency. Then add a bounded queue or timeout and observe how the service behaves as demand increases. Keep the experiment in a local environment.

## What to remember

Reliability is a user outcome, not a component status. Define measurable objectives, inspect distributions, and use telemetry to test hypotheses. A dashboard is useful only when it supports a clear operational question and leads to a safe action.

### Further reading

* [Google SRE books](https://sre.google/books/) — reliability engineering and error budgets.
* [The Site Reliability Workbook](https://sre.google/workbook/table-of-contents/) — practical exercises.
* [Software Engineering & Systems learning path](/articles/software-engineering-and-systems/) — full sequence.
