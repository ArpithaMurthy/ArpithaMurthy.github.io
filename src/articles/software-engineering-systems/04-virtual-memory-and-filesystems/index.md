# Virtual Memory and Filesystems

Virtual memory gives each process a useful address space, while filesystems organize persistent names and data. Both are abstractions over limited physical resources; understanding their boundaries helps explain isolation, caching, crashes, and why a successful write call may not mean durable data.

## A private view of memory

A program uses virtual addresses. The processor and operating system translate those addresses to physical memory pages, allowing processes to be isolated and memory to be managed flexibly. If a needed page is not currently in physical memory, the operating system may load it from storage, a much slower operation.

This abstraction does not mean memory is unlimited. Processes can exhaust available memory, trigger paging, or be terminated. Memory access patterns affect cache behavior too. Locality—reusing data near where it was just accessed—often improves performance.

## From file name to persistent bytes

A filesystem maps names and directories to metadata and file contents. Applications use system calls to read and write; the operating system may buffer these operations. The storage device and filesystem determine how updates become durable and how recovery works after interruption.

A write accepted by an API can still be in a cache. Durability may require explicit synchronization, a transaction, or a particular filesystem guarantee. Applications should understand their storage contract instead of assuming every write is immediately permanent.

## Trace a safe experiment

Write a small local program that creates a file, writes a record, closes it, and reads it after restart. Inspect file metadata and compare buffered versus explicitly synchronized writes using a controlled test. Do not simulate power loss on a real device; learn recovery behavior from documentation and disposable test environments.

## What to remember

Virtual memory primarily structures access and isolation; filesystems organize persistent state. Both can hide important costs and failure conditions. Ask which layer owns a guarantee, what the API promises, and what evidence would show that a change survived a crash.

### Further reading

* [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) — virtualization and persistence.
* [The Linux man-pages project](https://man7.org/linux/man-pages/) — memory mapping and file interfaces.
* [Software Engineering & Systems learning path](/articles/software-engineering-and-systems/) — the complete roadmap.
