# Systems Thinking: Layers, Boundaries, and Contracts

A software system is not just its application code: it is a set of components that exchange information under constraints. The fastest way to understand an unfamiliar system is to follow one request across its boundaries and ask what each layer promises, owns, and can fail to do.

## Start with one ordinary request

Imagine a browser loading a page that shows a person's saved reading list. The browser resolves a domain name, establishes a network connection, sends an HTTP request, and receives a response. A service authenticates the user, checks the request, reads records from a database, builds a result, and returns it. The operating system schedules the processes, manages memory, sends network data, and eventually mediates storage.

This is a useful first diagram, but it is not yet a trustworthy explanation. Does the browser reuse a connection? Is authentication local or delegated? Is the list read from a cache? Does the database commit before the service responds? What happens if the response is lost after the commit? A system model improves when every box has an explicit responsibility and every arrow has a contract.

## Layers are useful, not magical

Layers let a caller reason about a service without knowing every implementation detail. An application can ask an operating system to read a file without managing disk hardware directly. A database client can request rows without choosing the exact disk pages. HTTP can describe a request independently of the link technology underneath it.

Abstraction does not make lower-layer behavior disappear. A database query still costs CPU, memory, and I/O. A network call can be slow or fail. A virtual machine still shares physical resources. When performance or reliability matters, engineers must sometimes cross an abstraction boundary and inspect what it was hiding.

The practical skill is to move between levels: use a high-level contract to design, then descend one layer at a time when evidence shows a problem.

## Four questions for every component

1. **Responsibility:** What work belongs here, and what does not?
2. **State:** What information does it own? Which copy is authoritative? How is it changed and recovered?
3. **Contract:** What inputs, outputs, errors, timing, ordering, and compatibility does a caller rely on?
4. **Failure:** Can it be slow, unavailable, inconsistent, overloaded, or partially successful? What does the caller observe?

These questions expose ambiguous boundaries. For example, “the service retries” is incomplete until we know which failures are retried, how long, whether the operation is safe to repeat, and whether retries have a limit.

## A contract includes more than a type

A function signature can say `saveReadingList(list)`, but the contract still needs to answer whether duplicate entries are allowed, whether an empty list replaces or merges with the old one, whether a successful return means durable storage, and what happens after a timeout.

Types, schemas, and API definitions make some assumptions explicit. Tests and documentation can capture others. Good contracts also define error behavior and compatibility: what happens when a new client sends a field an old server does not understand? Stable interfaces reduce coordination costs, but overly generic interfaces can hide important constraints.

## Failure travels across boundaries

Suppose the service writes a record successfully but its response never reaches the browser. The browser sees a timeout, not proof that the write failed. If it retries, it may create a duplicate unless the operation has an idempotency strategy. This small example connects networking, API design, data integrity, and user experience.

Systems fail in partial ways: one component is healthy while another is not; a request is processed while its response is lost; a process crashes after writing only part of a file. Design around observable states, explicit deadlines, safe retries, and recovery—not around the assumption that a request either succeeded perfectly or did nothing.

## A small investigation

Run a local application and make one request. Draw the components and mark every network or process boundary. Then:

* Add timestamps around the request, application handler, and data access.
* Inspect the HTTP status, headers, and response body.
* Change one dependency in a local test setup, such as making the database unavailable, and observe the user-visible result.
* Restart the application and check which state survived.
* Write down one ambiguity in each boundary contract and decide how you would verify it.

Do not infer performance from one run. Repeat measurements, compare a baseline, and identify where the time is spent. The experiment is about learning to test a mental model, not proving a universal rule.

## The mental model to keep

Every system is simultaneously a set of abstractions and a physical execution. Boundaries clarify ownership and make change possible; they also introduce communication, failure, and coordination costs. Begin with the user's requirement, draw the path of data and control, define contracts, and descend into implementation only when the question requires it.

### Further reading

* [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) — processes, memory, concurrency, and persistence.
* [Computer Networking: A Top-Down Approach](https://gaia.cs.umass.edu/kurose_ross/) — protocol layering and end-to-end communication.
* [Designing Data-Intensive Applications](https://dataintensive.net/) — data systems, replication, and failure.
* [A Philosophy of Software Design](https://web.stanford.edu/~ouster/cgi-bin/book.php) — interfaces and complexity.
* [Software Engineering & Systems learning path](/articles/software-engineering-and-systems/) — full sequence, practice projects, and references.
