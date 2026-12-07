# Transactions, Concurrency, and Recovery

Transactions group data operations so a database can preserve application invariants when work succeeds, overlaps with other work, or is interrupted. Understanding isolation and recovery is essential whenever more than one request can change related records.

## Begin with an invariant

Imagine transferring money between two accounts. The intended invariant is that the debit and credit happen together: a transfer must not subtract from one account and fail before updating the other. A transaction gives the database a unit for committing or rolling back those operations.

ACID summarizes useful properties: atomicity, consistency, isolation, and durability. These terms do not choose a correct business rule for an application. The schema, transaction boundaries, isolation level, and storage configuration all affect what actually happens.

## Concurrency changes what a read means

Two transactions may read and update overlapping data. Depending on the isolation model, anomalies such as lost updates or inconsistent reads may be possible. Locking and multi-version concurrency control are mechanisms databases use to coordinate work, but each engine has specific behavior and trade-offs.

Write-ahead logging is a common recovery idea: record enough change information before applying data pages so the system can recover after a crash. It is not magic; durability still depends on configuration, hardware behavior, and the database's documented guarantees.

## Explore without risking data

Use a disposable local database. Begin two transactions that update the same test row, vary their order, and inspect results under documented isolation settings. Then terminate a test process—not a real production database—and restart to observe recovery.

## What to remember

State the invariant first, then choose transaction boundaries and verify the database's guarantees. A timeout does not always prove a transaction failed; the commit may have succeeded while the response was lost. This connects database correctness to network retries and idempotent application design.

### Further reading

* [CMU Database Systems](https://15445.courses.cs.cmu.edu/) — transactions, concurrency control, and recovery.
* [Designing Data-Intensive Applications](https://dataintensive.net/) — Martin Kleppmann.
* [Software Engineering & Systems learning path](/articles/software-engineering-and-systems/) — the complete series roadmap.
