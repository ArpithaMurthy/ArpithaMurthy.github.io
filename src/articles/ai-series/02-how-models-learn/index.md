# How a Model Learns from Examples

Imagine a postal service trying to read handwritten ZIP codes. A list of rules for every possible shape of every digit would be brittle: one person's 7 may look like another person's 1. A machine-learning approach uses examples—images paired with the right digits—and adjusts a model until its predictions improve.

That is the basic idea behind supervised learning: people provide examples and a target; the model adjusts internal parameters to reduce measured error.

<div class="article-diagram">
  <img src="/images/diagrams/model-learning-reference.svg" alt="Labeled examples train a model; held-out examples test it; then the model makes a prediction for a new input.">
</div>

## The examples are part of the specification

The model is not learning what a digit means in the way a child does. It is fitting patterns that help it map inputs to labels. If the training examples mostly show clear, centered handwriting, its test results may say little about smudged or unusually shaped digits.

Training performance is not enough. Keep some examples separate from training and use them to test how well the learned patterns carry over. Even that test only supports a claim about examples like the ones measured; it cannot guarantee performance in every post office or on every kind of envelope.

Unsupervised learning changes the task by looking for structure without supplied labels. Reinforcement learning uses feedback about actions and outcomes. Those methods differ in what feedback they receive; none makes the data or objective neutral.

The practical question is not only how large a model is. Ask who supplied its examples, what counted as a correct answer, and whether its evaluation resembles the setting where it will be used.

### Further reading

- [Supervised learning](https://scikit-learn.org/stable/supervised_learning.html) — scikit-learn user guide
- [Artificial Intelligence Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) — National Institute of Standards and Technology
