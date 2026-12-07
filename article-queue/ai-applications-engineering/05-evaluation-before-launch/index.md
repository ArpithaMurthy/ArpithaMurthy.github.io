# Evaluation Before Launch

An AI feature needs evidence that it performs the intended task under realistic conditions. Evaluation starts with examples and decision criteria, compares against a baseline, and inspects failures—not with a single benchmark score or a handful of impressive demos.

## Define what good means

Write a task statement and gather representative cases: ordinary inputs, ambiguous requests, missing context, rare but important scenarios, and cases where the right behavior is to abstain. Document expected outcomes and why they matter. Use data with appropriate permission and protect sensitive examples.

Choose a baseline such as existing manual work, a deterministic rule, or a simpler model. Score dimensions separately: correctness, completeness, evidence use, safety, latency, and cost. Human review is often needed for qualities that a simple automatic metric cannot capture.

## Keep evaluation evidence honest

Separate training or prompt-tuning examples from a final evaluation set. Repeatedly adjusting a system based on the same test examples makes that set less independent. Use a rubric, more than one reviewer for subjective judgments when possible, and report disagreement and uncertainty.

Inspect individual failures and outcomes by relevant user groups. A strong average can hide a costly edge case. Re-run the evaluation when prompts, models, retrieval, policies, or user workflows change.

## Try a small evaluation

Build a set of 30–50 synthetic or permissioned examples for one narrow task. Compare the AI-assisted workflow to a baseline. Have a reviewer score results without seeing which version produced them, then categorize failure causes. Treat the size as a learning exercise, not proof of readiness.

## What to remember

Evaluation measures a defined claim under selected conditions. It cannot establish universal safety or quality. State what was tested, what was not, and what decision the evidence supports.

### Further reading

* [Rules of Machine Learning](https://developers.google.com/machine-learning/guides/rules-of-ml) — evaluation and production practices.
* [Model Cards for Model Reporting](https://arxiv.org/abs/1810.03993) — intended use and limitations.
* [AI Applications Engineering learning path](/articles/ai-applications-engineering/) — the full sequence.
