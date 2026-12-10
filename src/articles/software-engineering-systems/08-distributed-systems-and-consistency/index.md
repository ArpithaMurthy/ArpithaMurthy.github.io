# Distributed Systems and Consistency

When a service spans machines, components can fail independently and messages can be delayed or lost. Distributed-systems design begins by acknowledging those partial failures, then making consistency, retries, replication, and recovery explicit.

## A lost response is ambiguous

A client sends a request. The server commits the change, but the response is lost. The client sees a timeout and cannot infer that the operation did nothing. Retrying a read is usually different from retrying a payment or order creation.

Idempotency keys and deduplication can make repeated requests safe when designed carefully. They do not create a universal exactly-once network; they define how a particular application recognizes and handles repeated intent.

## Replicas introduce consistency choices

Replication can improve availability and read capacity, but replicas may temporarily disagree. A read from a lagging replica can return older state. Stronger consistency can require more coordination and may reduce availability during some failures. Choose based on user-visible requirements, not slogans.

Clocks are also imperfect: machines can drift, and timestamps do not automatically establish causal order. Consensus protocols help distributed nodes agree on particular decisions under stated assumptions, but they are not a general replacement for application-level state design.

## Draw a failure trace

Use three boxes—a client, a service, and a database—and trace request, commit, lost response, retry, and final user-visible state. Identify which operations need idempotency and which read-after-write behavior users expect. Do this on paper or with a local test service.

## What to remember

Expect delay, duplication, and partial failure. Make retries bounded, define idempotency, and say which consistency properties the product needs. Distributed systems are not automatically more reliable than one well-designed process; every new boundary adds coordination and operational work.

### Further reading

* [Designing Data-Intensive Applications](https://dataintensive.net/) — Martin Kleppmann.
* [Distributed Systems](https://www.distributed-systems.net/index.php/books/ds4/) — Maarten van Steen & Andrew Tanenbaum.
* [Software Engineering & Systems learning path](/articles/software-engineering-and-systems/) — related reliability and database chapters.
