# The Question That Changed the Database

In 1970, IBM researcher Edgar F. Codd published a paper with a deliberately broad title: “A Relational Model of Data for Large Shared Data Banks.” His concern was not how to make a prettier table. It was how to let people describe relationships and ask questions without tying their programs to the physical path used to store each record.

## Ask for the result, not the route through storage

In a relational database, data is organized into relations, commonly represented as tables. A query describes which information is wanted; the database system decides how to retrieve it. Separating the logical question from physical storage meant the system could change its internal strategy without requiring every application to be rewritten.

The idea had to work on real machines. IBM's System R project began in 1973 to test the relational model. Donald Chamberlin and Raymond Boyce developed SQL as a language for queries; Patricia Selinger's cost-based optimizer helped the system compare ways to execute them. The story is a team effort—from theory to language to query planning.

For example, an application can ask for overdue orders without specifying which disk blocks to read first. As data grows, the database can use indexes or choose a different plan while the application continues to ask the same logical question.

Relational databases did not make other data models obsolete. They made one powerful promise practical: applications could ask new questions without owning the details of physical storage.

### Further reading

- [The Relational Database](https://www.ibm.com/history/relational-database) — IBM
- [A Relational Model of Data for Large Shared Data Banks](https://doi.org/10.1145/362384.362685) — Edgar F. Codd, 1970
