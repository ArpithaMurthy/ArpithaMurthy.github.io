# Why AI Gets Things Wrong

“The model got it wrong” can describe several different failures. A handwriting recognizer may see a digit it rarely encountered. A language model may invent a citation. A scoring system may be accurate overall but miss one group's cases more often. Each failure needs a different diagnosis.

## Three ways a system can miss

**The examples did not represent the real task.** A model trained mostly on clear, well-lit photographs may perform worse on low-light images. The problem is not fixed by asking it to “try harder”; the evaluation and data need to include the conditions it will face.

**The output is plausible but unsupported.** A language model can generate a fluent answer without retrieving a reliable fact. Adding a source lookup may help, but the system can still select irrelevant material or misstate what it found.

**The score hides the cost of errors.** An overall accuracy number treats mistakes as if they were interchangeable. In a medical screening or benefits decision, a missed positive and a false alarm can have different consequences, and error rates may vary across groups.

## Test the failure you care about

Before deciding that a model “works,” name the users, conditions, and error costs that matter. Test on examples that were not used for training, include cases near the boundaries, and break results down where an average would conceal meaningful differences. After deployment, look for changes in data and user behavior.

A benchmark is evidence about the benchmark. It becomes evidence about a real use only when the test resembles that use—and when the measured errors match the harm people are trying to avoid.

### Further reading

- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [On the Dangers of Stochastic Parrots](https://arxiv.org/abs/2103.00020) — Bender et al., 2021
