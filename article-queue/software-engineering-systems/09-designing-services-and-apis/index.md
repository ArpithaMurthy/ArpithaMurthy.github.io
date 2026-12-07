# Designing Services and APIs

An API is a contract between independently changing parts of a system. A service boundary can clarify ownership and enable independent deployment, but it also adds network failure, versioning, security, and operational responsibilities.

## Start with the boundary's purpose

Before splitting an application into services, identify a concrete need: independent scaling, separate data ownership, a distinct change cadence, or a meaningful reliability boundary. If the motivation is only “microservices are modern,” the new network and deployment complexity may make the system harder to change.

An API contract includes inputs, outputs, errors, authorization, timing, and compatibility—not only a JSON schema. The caller needs to know whether a repeated request is safe, what a timeout means, and how a new optional field affects older clients.

## Compare two designs

Consider a small shop with a catalog and orders. A modular monolith can preserve clear code boundaries while sharing one deployment and transaction context. Separate catalog and order services allow independent ownership but now need remote calls, identity propagation, timeouts, versioned events, and reconciliation if one component succeeds while another fails.

Neither design is universally best. Start from domain invariants and team needs, then choose the simplest boundary that provides real value.

## A design exercise

Write a one-page API contract for a read operation and a state-changing operation. Include example requests, success and error responses, authorization rules, timeout behavior, idempotency, and compatibility expectations. Ask another person to implement a client from the contract alone.

## What to remember

Good boundaries reduce accidental coupling and make ownership explicit. Distributed boundaries also create new failure modes. Treat them as a deliberate trade: define the contract, measure the operational cost, and keep internal modules cohesive even when they share one process.

### Further reading

* [A Philosophy of Software Design](https://web.stanford.edu/~ouster/cgi-bin/book.php) — John Ousterhout.
* [Designing Data-Intensive Applications](https://dataintensive.net/) — Martin Kleppmann.
* [Software Engineering & Systems learning path](/articles/software-engineering-and-systems/) — complete path and references.
