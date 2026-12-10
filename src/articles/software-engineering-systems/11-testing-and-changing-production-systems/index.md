# Testing and Changing Production Systems

Software changes are safer when tests exercise the boundaries that matter and deployments preserve compatibility while old and new versions coexist. Testing and release engineering reduce uncertainty, but they cannot remove the need for observability, rollback planning, and learning from incidents.

## Choose tests by the risk they cover

Unit tests check small pieces in isolation. Integration tests exercise real boundaries such as a database or queue. End-to-end tests validate a user journey through the complete system, but are slower and can be more brittle. A useful test portfolio focuses on important behavior rather than maximizing one kind of test.

Tests should protect contracts and invariants: an unauthorized user cannot read another user's record; a repeated request does not create duplicate state; a migration preserves existing data. A test that passes only because it repeats the implementation's assumptions may not catch the real failure.

## Migrations must tolerate overlap

During a rolling deployment, old and new application versions may run together. An expand-and-contract migration first adds a compatible field or representation, then deploys code that can use both, backfills safely, and only later removes the old structure. The exact process depends on the database and service constraints.

Rollback is not always as simple as redeploying old code. A destructive data transformation may not be reversible, so recovery and forward-fix plans matter.

## Practice on a disposable service

Add a schema change to a local app. Write compatibility tests for old and new code paths, run a migration against sample data, and document what happens if deployment stops halfway. Add a health signal that would reveal a failed migration.

## What to remember

Tests provide evidence within their scope, not proof of all behavior. Combine automated tests with staged rollout, monitoring, clear ownership, and an incident process that looks for systemic causes. A safe change is designed across code, data, deployment, and recovery.

### Further reading

* [Continuous Delivery](https://continuousdelivery.com/) — Jez Humble & David Farley.
* [Google SRE books](https://sre.google/books/) — operational change and incident learning.
* [Software Engineering & Systems learning path](/articles/software-engineering-and-systems/) — the related production-systems curriculum.
