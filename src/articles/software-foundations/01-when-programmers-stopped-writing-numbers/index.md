# The Programmer Who Wanted to Stop Writing Numbers

On the IBM 704, a scientific program ultimately had to become machine instructions. The question for John Backus and his IBM team was whether a programmer could describe a calculation in a clearer language and trust a compiler to translate it without wasting the expensive computer's time.

Their answer was FORTRAN, released in 1957. The name came from "Formula Translation": the compiler translated mathematical expressions and other statements into instructions for the IBM 704.

## The compiler had to earn programmers' trust

Some programmers believed a compiler would produce slower code than a human expert writing machine instructions directly. That skepticism was practical: computing time was costly, and a readable program was not useful if it ran too slowly.

Backus's team built an optimizing compiler that could produce efficient machine code. IBM's history describes the result as approaching hand-crafted code performance on the 704. FORTRAN therefore offered more than convenient notation; it made a case that programmers could move up a level of abstraction without surrendering the machine.

Earlier work—including Grace Hopper's A-0 and Backus's Speedcode—had already explored translation. FORTRAN became an influential demonstration in scientific computing, not the first high-level language or the work of one person alone.

Today, programmers rarely write every processor instruction themselves. The compiler still makes the same bargain: express the problem in a language people can work with, then translate and optimize it for a particular machine.

### Further reading

- [FORTRAN](https://www.ibm.com/history/fortran) — IBM
- [Timeline of Software Languages](https://www.computerhistory.org/timeline/software-languages/) — Computer History Museum
