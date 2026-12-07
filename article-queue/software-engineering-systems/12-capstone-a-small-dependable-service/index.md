# Capstone: A Small Dependable Service

A dependable service is not the one with the most components; it is the simplest design that meets a clear user need and makes its failures observable and recoverable. This capstone brings operating systems, networking, data modeling, transactions, testing, and operations into one modest project.

## Define a narrow requirement

Build a reading-list service where a signed-in user can add, view, and remove entries. Write down what success means: a user sees only their own list, updates survive a restart, duplicate submissions have defined behavior, and errors do not expose private data.

Draw one request from client to service to database and back. Mark process boundaries, the API contract, authorization check, transaction, and telemetry. A single service and local relational database are enough; extra infrastructure should solve a stated requirement.

## Build and verify

Implement input validation, server-side authorization, schema constraints, and a transaction for each state change. Add unit and integration tests for ordinary cases, invalid input, unauthorized access, duplicate requests, and database failure. Log request IDs and outcomes without storing unnecessary personal data.

Measure a baseline for response time and resource use. Then use a controlled local test to slow or stop the database. Observe the user-visible error, ensure retries are bounded, restore the dependency, and document recovery.

## Review the trade-offs

Explain why the service is one process, what the database guarantees, what happens if the response is lost after a commit, and what the logs omit for privacy. Identify one limitation you accept and how you would know if it becomes important.

## What to deliver

Provide a small architecture diagram, requirements and invariants, API examples, test evidence, a runbook, and a short design note. The goal is not to claim the system cannot fail; it is to make the reasoning and remaining risks understandable to another engineer.

### Further reading

* [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) — machine and process foundations.
* [Designing Data-Intensive Applications](https://dataintensive.net/) — storage and distributed behavior.
* [Google SRE books](https://sre.google/books/) — reliability and operations.
* [Software Engineering & Systems learning path](/articles/software-engineering-and-systems/) — all episodes and references.
