# Software Engineering & Systems: A Path from First Principles to Production

This learning path connects the code we write to the machines, data stores, networks, and teams that make software dependable. It is designed as a long-form course and a future video series: study one idea, build a small experiment, explain the trade-offs, then revisit the system under load and failure.

<div class="article-diagram">
  <img src="/images/diagrams/systems-request-journey-reference.svg" alt="Animated request flow from a person through client networking, operating-system resources, an application service, a database, and back as a response with telemetry.">
</div>

## What “expert” means here

Expertise is not memorizing every operating-system call or database algorithm. It is being able to explain a system at several levels, predict how it behaves when assumptions fail, measure what is actually happening, and choose a design whose costs fit its context. The recurring questions are: What state exists? Who owns it? What can fail? What does a caller observe? How do we know the system is correct and healthy?

## Suggested prerequisites and study loop

Be comfortable reading one programming language, using a terminal, and working with basic data structures. Refresh discrete math, binary representation, and Big-O notation as needed; do not wait to master every prerequisite before building.

For each chapter, write down a prediction before running an experiment. Draw the data or control flow, implement the smallest demonstration, collect evidence, and explain the result in plain language. Keep a notebook of assumptions, failure modes, and trade-offs. Revisit earlier conclusions after learning a lower layer.

## Video-series outline and script beats

Each episode restates its problem and vocabulary, so it works when found on its own. The order moves from machine foundations to operating systems, networks, data, and production practice. A useful episode rhythm is: user-visible question, one diagram, a concrete trace or experiment, a boundary or failure case, a short recap, and a pointer to the next question.

### Episode 01 — [Systems thinking: layers, boundaries, and contracts](/articles/systems-thinking-layers-boundaries-and-contracts/)

**Opening:** “What really happens when you click Save?” Trace a familiar request and introduce layers as useful abstractions, not magic.

**Visual and narration:** Follow the request through client, network, operating system, service, and database. At each boundary ask who owns state, what the contract promises, and what a caller sees if the component is slow or partially succeeds.

**Close:** Draw one system you know and mark its unknowns. The next episode descends from the whole request to the physical representation and execution of instructions.

### Episode 02 — [How a computer represents and executes work](/articles/how-a-computer-represents-and-executes-work/)

**Opening:** “How does a sentence in a program become a change in memory?” Define bits, bytes, integer representation, instructions, and the role of a compiler before following one simple expression.

**Visual and demo:** Animate source code through compilation into instructions, then show registers, memory, and a CPU executing a small operation. Compare a value's decimal and binary representation; use a safe toy example to show why fixed-width integers can overflow.

**Close:** Abstraction lets people reason at a useful level, while caches and memory layout still affect performance. Lead into the operating system that shares the machine among programs.

### Episode 03 — [Processes, threads, and scheduling](/articles/processes-threads-and-scheduling/)

**Opening:** “How can one computer appear to run many programs at once?” Define a process as an isolated execution environment and a thread as a path of execution sharing process resources.

**Visual and demo:** Show a scheduler switching between runnable tasks, then zoom into a shared counter updated by two threads. Use a harmless local example to reveal a race, and show how synchronization changes the outcome.

**Close:** Concurrency is about overlapping work; parallelism is simultaneous execution. A lock can protect shared state but may introduce waiting or deadlock. Next ask how each process gets an address space and persistent files.

### Episode 04 — [Virtual memory and filesystems](/articles/virtual-memory-and-filesystems/)

**Opening:** “Why does a program use addresses that are not direct locations on a memory chip?” Explain virtual address spaces, pages, translation, and isolation at a conceptual level.

**Visual and demo:** Animate a virtual address mapping to a physical page, then contrast a memory write with a file write. Show the filesystem path from a process request to buffered data and eventual storage, including the possibility of a crash before durability.

**Close:** Virtualization gives useful boundaries but does not erase resource limits. A successful write call may not mean the bytes are safely on durable media. Bridge to data moving between machines.

### Episode 05 — [How networks move information](/articles/how-networks-move-information/)

**Opening:** “What does a browser need before it can request a page?” Define naming, addressing, routing, transport, and application protocols as distinct jobs.

**Visual and demo:** Trace a domain lookup, connection, HTTP request, and response. Compare TCP's ordered byte stream with UDP's datagrams at a high level; add latency, packet loss, and a deadline to show why a network call is not a local function call.

**Close:** TLS protects a communication channel under identity and configuration assumptions. Do not equate retries with guaranteed success. Next follow the request to the database that stores its state.

### Episode 06 — [How relational databases answer questions](/articles/how-relational-databases-answer-questions/)

**Opening:** “Why can a query describe what data is wanted without specifying every disk location?” Introduce relations, rows, columns, keys, constraints, and SQL.

**Visual and demo:** Begin with a table of accounts and events, express a question with a join, and compare scanning all rows with using an index. Read a query plan from a small sample database and explain why an index trades extra storage and write work for faster access in some workloads.

**Close:** A relational schema encodes assumptions and constraints. A query plan is evidence about one execution, not a promise about every dataset. Next ask how simultaneous changes preserve invariants.

### Episode 07 — [Transactions, concurrency, and recovery](/articles/transactions-concurrency-and-recovery/)

**Opening:** “If two people update the same balance at once, which result is correct?” Define a transaction as a group of operations expected to preserve specified invariants.

**Visual and demo:** Animate two transfers interleaving, then show how a transaction makes the intended update atomic. Introduce isolation anomalies and explain that ACID labels do not pick the right isolation level automatically. Show write-ahead logging as a recovery idea, not a full database implementation.

**Close:** A committed transaction has a meaning defined by the database and configuration. Practice stating invariants and failure assumptions. Next widen the boundary from one database to multiple machines.

### Episode 08 — [Distributed systems and consistency](/articles/distributed-systems-and-consistency/)

**Opening:** “What if the server completed your request but the reply disappeared?” Use that ambiguity to introduce partial failure, retries, idempotency, and duplicate effects.

**Visual and demo:** Draw a client, two replicas, and a lost response. Trace the difference between retrying a read and retrying a payment-like operation. Then introduce replication lag, consistency choices, clocks, and consensus as distinct topics rather than one magic solution.

**Close:** There is no general guarantee of exactly-once effects from a network retry alone. Design around explicit state, idempotency, and recovery. Next decide where service boundaries are worth their coordination cost.

### Episode 09 — [Designing services and APIs](/articles/designing-services-and-apis/)

**Opening:** “When should one codebase become several services?” Start from ownership, change rate, scaling needs, team boundaries, and failure isolation—not from a diagram style.

**Visual and demo:** Compare one modular application with a split service design. Trace an API request and label schema, authorization, error, timeout, and version-compatibility contracts. Show that a remote call adds network and operational failure modes.

**Close:** A service boundary can enable independent change, but it costs communication and operations. Keep the simplest architecture that meets real constraints. Next measure whether the system is actually meeting its reliability goals.

### Episode 10 — [Reliability, performance, and observability](/articles/reliability-performance-and-observability/)

**Opening:** “Is the service healthy if its average latency looks good?” Define a user-centered service-level indicator and distinguish it from a target or SLO.

**Visual and demo:** Plot a latency distribution to reveal a slow tail hidden by an average. Connect a request across logs, metrics, and traces; explain what each signal can and cannot tell you. Sketch overload, queue growth, timeouts, and graceful load shedding.

**Close:** Observability helps answer questions about behavior; it does not prevent failure on its own. Tie a reliability target to user impact, then move to how changes can be tested and safely delivered.

### Episode 11 — [Testing and changing production systems](/articles/testing-and-changing-production-systems/)

**Opening:** “How do we change a system without losing the behavior people rely on?” Distinguish unit, integration, and end-to-end tests by the boundary each exercises.

**Visual and demo:** Show a database schema migration across old and new application versions. Explain backward-compatible expand-and-contract changes, staged deployment, monitoring, and rollback limitations when data has already changed.

**Close:** Tests reduce uncertainty but cannot prove every future behavior. Combine automated checks, reviews, operational monitoring, and incident learning. Next apply the entire reasoning loop in a capstone.

### Episode 12 — [Capstone: a small dependable service](/articles/capstone-a-small-dependable-service/)

**Opening:** “Can we design a modest service and explain how it behaves when one dependency fails?” State a simple user requirement and success measures.

**Narration and visual:** Draw the data model, API, process boundaries, request flow, transaction, and telemetry. Build a small service with validation, authorization, persistence, tests, and a runbook; measure one baseline.

**Close:** In a local controlled setup, introduce a dependency timeout and document what the user sees, how the system recovers, and what evidence helps diagnosis. Finish with trade-offs and residual risks, not a claim that the service cannot fail.

## Practice projects

* **Trace a request:** start with a local web request and diagram DNS, connection setup, application work, database query, response, and logs. Record which steps are guesses and verify them.
* **Build a tiny key-value store:** begin in memory, then add a file format, restart recovery, a simple index, and tests for interrupted writes. Treat it as a learning exercise, not production storage.
* **Build a small service:** expose a versioned API, validate input, persist records transactionally, add structured logs and metrics, and write a runbook.
* **Run a failure game locally:** add latency or stop a dependency in a controlled test environment. Observe timeouts, retries, duplicate requests, and recovery. Never experiment on systems you do not own or have explicit permission to test.
* **Write a design note:** state requirements, invariants, alternatives, failure modes, operational signals, and a migration plan. Good engineering makes reasoning reviewable.

## A reference shelf

Start with a course or book, not a pile of technology-specific tutorials. Read selectively and keep primary documentation close at hand.

### Operating systems and computer architecture

* [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) — Arpaci-Dusseau & Arpaci-Dusseau; a free, approachable text on virtualization, concurrency, and persistence.
* [Computer Systems: A Programmer’s Perspective](https://csapp.cs.cmu.edu/) — Bryant & O’Hallaron; how programs meet machine representations, memory, and systems interfaces.
* [The Linux man-pages project](https://man7.org/linux/man-pages/) — precise reference for Linux/POSIX interfaces.

### Networks, databases, and distributed systems

* [Computer Networking: A Top-Down Approach](https://gaia.cs.umass.edu/kurose_ross/) — Kurose & Ross; an approachable way into network protocols.
* [RFC Editor](https://www.rfc-editor.org/) — primary specifications for Internet protocols; read the relevant sections rather than treating an RFC as a beginner textbook.
* [CMU Database Systems](https://15445.courses.cs.cmu.edu/) — lectures, notes, and assignments on database internals.
* [Database System Concepts](https://www.db-book.com/) — Silberschatz, Korth & Sudarshan; a broad database textbook.
* [Designing Data-Intensive Applications](https://dataintensive.net/) — Martin Kleppmann; a practical conceptual map of storage and distributed data systems.

### Software design and operations

* [The Pragmatic Programmer](https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/) — Hunt & Thomas; durable habits for building and maintaining software.
* [A Philosophy of Software Design](https://web.stanford.edu/~ouster/cgi-bin/book.php) — John Ousterhout; complexity, modularity, and the design of interfaces.
* [Google SRE books](https://sre.google/books/) — free operational material on reliability, monitoring, and incident response.
* [The Twelve-Factor App](https://12factor.net/) — a concise set of deployability principles; treat it as a useful reference, not a universal law.

## How to know you are progressing

You should be able to explain what happens between a client sending a request and durable data being written; distinguish a process from a thread, a cache from a source of truth, and a timeout from cancellation; read a basic query plan; reason about retry safety; and use measurements to identify a bottleneck. More importantly, you should be able to say what you still do not know and what evidence would resolve it.

The goal is not to collect fashionable architecture diagrams. It is to build a correct, observable, changeable system at the simplest scale that meets its requirements—and to know when new requirements justify more complexity.
