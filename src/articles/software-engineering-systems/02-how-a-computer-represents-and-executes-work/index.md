# How a Computer Represents and Executes Work

Programs look like expressions and names, but computers ultimately manipulate bit patterns through instructions and memory. Following one value from source code to execution helps explain data representation, compilers, processor work, and why performance depends on more than how short the code looks.

## Start with a value

Take the integer `13`. In binary it is `1101`; in memory it occupies a fixed number of bits chosen by its type and platform. Those bits do not intrinsically mean “thirteen”—the program's interpretation gives them meaning. The same bytes can represent text, a color, an instruction, or part of a larger value.

Integer width matters. An unsigned eight-bit integer represents values from 0 to 255. Adding one to 255 cannot produce 256 in that representation; the result wraps according to the language and operation. Signed representations and overflow rules require care too. In safety-critical code, relying on accidental overflow is a defect, not an optimization.

## Trace the work

A compiler translates a source program into a representation the target machine can execute, often applying optimizations along the way. A processor fetches instructions, operates on values in registers, and reads or writes memory. The actual details vary by architecture, but the mental model is enough to reason about many costs.

Memory is not equally fast at every level. Registers, caches, main memory, and storage have different capacities and access times. Reusing nearby data can help a program run faster because caches exploit locality. This is why two algorithms with similar Big-O complexity can behave differently on real hardware.

## Try a small experiment

Use a language you know to print a value's type and size, then inspect a compiler's optimized output for a tiny function. Compare a loop that repeatedly walks a contiguous array with one that jumps around a much larger data structure. Measure before drawing conclusions; runtime noise and compiler behavior matter.

## What to remember

Abstractions let us write useful programs, but data representation and memory hierarchy still shape their behavior. Ask what the bits mean, what work the compiler emitted, and where the data lives before assuming the machine is doing what the source visually suggests.

### Further reading

* [Computer Systems: A Programmer's Perspective](https://csapp.cs.cmu.edu/) — Bryant & O'Hallaron.
* [The C Programming Language](https://www.pearson.com/en-us/subject-catalog/p/c-programming-language/P200000000342) — Kernighan & Ritchie.
* [Software Engineering & Systems learning path](/articles/software-engineering-and-systems/) — the complete episode sequence.
