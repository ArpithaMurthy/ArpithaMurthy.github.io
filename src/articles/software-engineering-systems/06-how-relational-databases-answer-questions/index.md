# How Relational Databases Answer Questions

A relational database lets an application ask for data by describing relationships and constraints rather than naming exact disk locations. Tables, keys, SQL, indexes, and query plans form a compact toolkit for building data systems whose behavior can be reasoned about.

## Model facts and relationships

A table represents rows with attributes. A primary key identifies a row; a foreign key can state that a reference must point to an existing row. Constraints encode rules such as uniqueness or non-null values. These rules protect data even when multiple parts of an application write to it.

SQL describes the result wanted. A query joining accounts to events expresses a relationship; the database optimizer chooses a plan to produce the result. The plan may scan rows, use an index, join tables in different orders, or combine strategies.

## Indexes are trade-offs

An index helps find rows without scanning every record, but it occupies storage and must be maintained as data changes. An index that does not match the query may add cost without helping. Read the actual query plan and test with representative data rather than adding indexes by intuition.

## Try it with a small dataset

Create two related tables in SQLite, add constraints, and write a query that joins them. Run the query plan before and after creating an index. Then try inserting a duplicate key and a broken foreign-key reference; observe how constraints protect invariants.

## What to remember

The relational model separates the logical question from physical storage. Constraints make important rules explicit; indexes support selected access patterns at a cost. A database is not just a place to put JSON—it is a system that can enforce consistency and coordinate concurrent work.

### Further reading

* [CMU Database Systems](https://15445.courses.cs.cmu.edu/) — database internals and assignments.
* [Database System Concepts](https://www.db-book.com/) — Silberschatz, Korth & Sudarshan.
* [Software Engineering & Systems learning path](/articles/software-engineering-and-systems/) — related systems topics.
