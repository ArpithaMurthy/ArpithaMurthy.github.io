# Processes, Threads, and Scheduling

A computer can keep many programs responsive by sharing processor time and isolating their execution. Processes, threads, and schedulers are the operating system concepts behind that experience—and they explain why shared mutable state creates bugs that are difficult to reproduce.

## Process and thread are different boundaries

A process is an operating-system-managed program instance with its own address space and resources. A thread is an execution path inside a process. Threads in the same process can share memory, which makes communication fast but also means that two threads may read or update the same value at the same time.

The scheduler chooses which runnable thread gets processor time. A context switch pauses one execution path and resumes another. Switching is useful for responsiveness and sharing, but it has a cost. On multicore hardware, some threads may genuinely run in parallel; on one core, the operating system interleaves them.

## Why a race occurs

Suppose two threads increment a shared counter. Each increment appears simple, but the machine may implement it as a read, add, and write. If both threads read the old value before either writes, one update can be lost. The result depends on timing, so the bug may disappear when a debugger or log changes that timing.

Locks, atomic operations, message passing, and immutable data are different ways to coordinate work. Each has trade-offs: locks can serialize work or deadlock; atomics can be difficult to reason about; message passing requires clear ownership and queue limits.

## Try it safely

In a local program, run two workers that update a shared counter many times. Compare an unsynchronized version with one protected by a lock or atomic primitive. Repeat the test, then reason about why one successful run cannot prove the program race-free.

## What to remember

Concurrency means work overlaps; parallelism means work runs at the same instant. Shared state creates coordination obligations. Choose a model that makes ownership clear, then test and measure it under realistic scheduling rather than assuming a line of code executes indivisibly.

### Further reading

* [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) — processes, scheduling, and concurrency.
* [The Linux man-pages project](https://man7.org/linux/man-pages/) — process and thread interfaces.
* [Software Engineering & Systems learning path](/articles/software-engineering-and-systems/) — how this topic connects to the full system.
