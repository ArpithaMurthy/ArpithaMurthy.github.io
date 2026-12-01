# Why Generative AI Can Sound So Sure

Ask a language model to finish “The capital of Australia is…” and it will likely produce “Canberra.” Ask for the name of a little-known local official, and it may produce an equally fluent answer that is wrong. The sentences can sound equally certain because fluency is what the system generates—not a meter of verified knowledge.

## A language model predicts continuations

During training, a language model learns statistical patterns in sequences of text. Given a context, it produces a likely next token, then another, building a response one piece at a time. This mechanism can support useful tasks: drafting, transforming text, brainstorming, or explaining familiar patterns.

But likely text is not the same as a checked fact. A model may continue a mistaken premise, fill a gap with a plausible detail, or cite a source that does not support its claim. A polished answer is a property of the language, not proof of the underlying statement.

## Evidence has to come from somewhere

For a question about a specific document, give the system that document and ask it to quote or point to the relevant passage. Then check whether the passage actually supports the answer. Retrieval can improve access to evidence, but it can retrieve the wrong passage or be summarized incorrectly.

For a creative prompt, factual certainty may not matter. For a medical, legal, or financial answer, unsupported fluency is a poor substitute for a qualified source. The tool should fit the consequence of being wrong.

### Further reading

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762) — Vaswani et al., 2017
- [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165) — Brown et al., 2020
- [NIST Generative AI Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) — National Institute of Standards and Technology
