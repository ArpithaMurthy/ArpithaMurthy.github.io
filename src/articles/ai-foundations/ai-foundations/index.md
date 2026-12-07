# AI Foundations: From Data and Probability to Learning Systems

This path builds the ideas needed to understand what machine learning systems optimize, why they generalize—or fail to—and how modern neural networks fit into a longer history of artificial intelligence. It is a study curriculum and a video-series outline, with mathematical intuition, small experiments, and primary references.

<div class="article-diagram">
  <img src="/images/diagrams/ai-learning-evidence-loop-reference.svg" alt="Animated learning pipeline from task and data through a model objective, training, validation, held-out evaluation, and use in context.">
</div>

## A sensible route through the field

You do not need advanced mathematics to begin. Algebra, functions, vectors, basic derivatives, and programming are enough for the first experiments. When a concept depends on calculus, linear algebra, or probability, learn that mathematics alongside the model rather than treating it as a gate.

### Video-series outline and script beats

Each episode is self-contained: it states the task, defines the terms it needs, works through one example, and ends with a limitation. The sequence develops a toolkit, not a single theory that explains all intelligence. Use one running example—classifying handwritten digits or estimating a numeric outcome—and revisit it as the methods change.

### Episode 01 — [What does it mean for a system to learn?](/articles/what-does-it-mean-for-a-system-to-learn/)

**Opening:** “If a model improves on examples, what exactly has it learned?” Define task, data, model, parameters, objective, training, and inference.

**Narration and visual:** Trace labeled examples through a model and loss function to an updated parameter set, then separate training examples from held-out examples. Explain that the objective and sample determine what improvement means.

**Close:** A learned pattern is not automatically human understanding or reliable knowledge. Ask what evidence would show generalization. Next introduce probability as the language for uncertain examples and predictions.

### Episode 02 — Probability, uncertainty, and information

**Opening:** “What does a 90% prediction mean, and when should we trust it?” Introduce events, random variables, conditional probability, distributions, and Bayes' rule using a familiar diagnostic or spam-filter example.

**Visual and demo:** Draw a probability tree and update a belief after observing evidence. Contrast a base rate with a conditional probability; show how a rare event can make a seemingly accurate test produce many false positives.

**Close:** Probabilities depend on a model and assumptions; a model score is not automatically calibrated. Mention entropy as a way to describe uncertainty or information in a distribution. Next represent examples numerically.

### Episode 03 — Representations and linear models

**Opening:** “How can a program draw a boundary between two classes?” Turn a small table of examples into feature vectors and define a linear score.

**Visual and demo:** Plot two features, draw a decision boundary, and move one coefficient to show how the boundary changes. Fit a small linear regression or logistic classifier and compare its predictions with a simple baseline.

**Close:** Features encode a view of the problem; a linear model can only express patterns allowed by that representation and transformation. Next ask how parameters are selected from data.

### Episode 04 — Learning as optimization

**Opening:** “How does training decide which parameter change is an improvement?” Define a loss function, gradient, and gradient descent as a procedure that follows local information about how loss changes.

**Visual and demo:** Animate a point moving down a one-dimensional loss curve, then show a contour plot for two parameters. Explain learning rate with steps that are too small, useful, or unstable.

**Close:** Optimization minimizes a chosen objective; it does not certify that the objective matches the real goal. Regularization changes the fitting trade-off. Next test whether low training loss predicts performance on new examples.

### Episode 05 — Generalization and evaluation

**Opening:** “Why can a model score almost perfectly in training and fail after deployment?” Define training, validation, and test data and explain why repeated test-set tuning leaks information.

**Visual and demo:** Animate a clean data split, then deliberately place a post-outcome feature in the training data to create leakage. Compare training and held-out scores; inspect precision, recall, error distributions, and a calibration plot as appropriate to the task.

**Close:** Evaluation is a claim about a sampled setting, not a guarantee about every future case. Discuss distribution shift and subgroup performance. Next compare other model families and their assumptions.

### Episode 06 — Trees, kernels, and ensembles

**Opening:** “Are neural networks always the best starting point?” Introduce decision trees as repeated feature-based splits, kernels as similarity-based methods, and ensembles as combinations of models.

**Visual and demo:** Grow a shallow decision tree on a tiny dataset and show how a deeper tree can memorize examples. Compare a linear baseline, tree, and small ensemble on the same held-out split.

**Close:** Model choice is about data, scale, interpretability, and inductive bias, not novelty. Establishing strong baselines is part of scientific reasoning. Next compose simple transformations into a neural network.

### Episode 07 — Neural networks and representation learning

**Opening:** “How can several simple layers represent a more complex relationship?” Define units, weights, biases, nonlinear activations, and a feed-forward network.

**Visual and demo:** Animate a two-layer network mapping an input through intermediate activations to an output. Show backpropagation conceptually as the chain rule assigning how parameter changes affect the loss; avoid presenting it as magic.

**Close:** A network's expressive power comes with data, compute, optimization, and evaluation costs. Embeddings are learned representations, not guaranteed semantic maps. Next examine the architecture behind modern language models.

### Episode 08 — Attention and language models

**Opening:** “How does a language model produce the next token?” Define tokenization, context, next-token prediction, and a transformer at a high level.

**Visual and demo:** Show a sentence converted into tokens, attention connecting contextual positions, and a probability distribution over next tokens. Explain pretraining versus later instruction tuning without implying that either step verifies factual claims.

**Close:** Fluent generation follows learned statistical structure and decoding choices; it is not a built-in fact-checking mechanism. Note context limits and training-data uncertainty. Next compare other kinds of generative models.

### Episode 09 — Generative models beyond language

**Opening:** “What does it mean to generate an image, sound, or other sample?” Contrast the broad goals of autoregressive models, latent-variable models, and diffusion-style generation.

**Visual and demo:** Use a conceptual noise-to-image sequence for diffusion and a compressed latent representation for an autoencoder. Emphasize that the animation illustrates a process, not the exact internal reasoning of every deployed model.

**Close:** A model's output distribution is shaped by data and objectives; plausible output does not establish provenance or truth. Next move from predicting examples to choosing actions over time.

### Episode 10 — Reinforcement learning and decision-making

**Opening:** “How can an agent learn when feedback arrives after a sequence of actions?” Define state, action, reward, policy, return, exploration, and environment.

**Visual and demo:** Animate an agent moving through a tiny grid, receiving rewards, and updating a policy. Contrast immediate reward with long-term return and introduce a reward proxy that can be optimized in a way designers did not intend.

**Close:** A reward function is a specification with blind spots, and exploration has costs. Real-world use requires safeguards and evaluation beyond the reward number. Next ask how evidence and impact should be assessed.

### Episode 11 — Evaluation, limitations, and responsible use

**Opening:** “A benchmark score went up. What can we responsibly conclude?” Separate capability on a benchmark from performance in a workflow and from social impact.

**Visual and demo:** Follow a claim back to the dataset, sample, label, metric, and intended population. Show how aggregate accuracy can hide unequal error rates or rare high-impact failures; discuss privacy, consent, documentation, and human accountability.

**Close:** State uncertainty and limits alongside measured results. There is no single score for responsible use. Next produce a small, reproducible model report as the series capstone.

### Episode 12 — Capstone: teach a model a task

**Opening:** “Can we make a modest prediction and explain exactly what the experiment supports?” Choose a public, appropriately licensed dataset and state a narrow task.

**Narration and visual:** Build a simple baseline, split data before tuning, train one model, measure on held-out examples, inspect errors, and test one distribution change. Show the data path and keep the final test set untouched.

**Try it and close:** Write a report covering task, data, objective, baseline, metrics, limitations, and appropriate use. The success criterion is a reproducible, honest conclusion—not the highest score.

## Core concepts to master

* A **dataset** is a sample from a process, not the world itself. Collection, labels, and missing examples shape what can be learned.
* A **model** is a parameterized function or decision procedure. Its representation and assumptions constrain what patterns it can express.
* An **objective** says what training rewards. Lower training loss is not synonymous with truth, usefulness, or fairness.
* **Generalization** is performance on relevant unseen examples. It must be measured with data that reflects the intended setting and is kept separate from tuning.
* **Uncertainty** has several sources: limited data, ambiguous labels, model limitations, and changing environments. A confidence score is meaningful only if evaluated and calibrated for a task.
* A **benchmark** is an instrument. It measures selected tasks under selected conditions and can be gamed or become stale.

## Learning projects

1. Fit linear regression to a small public dataset. Plot residuals and compare training and test error.
2. Train a classifier using a simple baseline before trying a neural network. Keep a final test set untouched.
3. Intentionally introduce data leakage and observe the misleading score; then fix the split.
4. Change class balance or input conditions and measure how errors move. Inspect individual cases, not only an aggregate score.
5. Write a one-page model report: task, data, baseline, evaluation, limitations, and appropriate use.

Use public, appropriately licensed data. Never put private or sensitive data into a hosted service without authorization and a clear data-handling agreement.

## Mathematical toolkit

Learn enough linear algebra to reason about vectors, matrices, dot products, and transformations; enough calculus to interpret derivatives and gradients; and enough probability and statistics to reason about conditional distributions, sampling, confidence intervals, and experimental variation. Discrete mathematics helps with algorithms and logic. The objective is fluent intuition and careful interpretation, not symbolic performance for its own sake.

## Classic references and courses

* [Artificial Intelligence: A Modern Approach](https://aima.cs.berkeley.edu/) — Russell & Norvig; a broad introduction to AI ideas, beyond machine learning alone.
* [Pattern Recognition and Machine Learning](https://www.microsoft.com/en-us/research/people/cmbishop/prml-book/) — Christopher Bishop; a mathematically grounded treatment of probabilistic machine learning.
* [The Elements of Statistical Learning](https://hastie.su.domains/ElemStatLearn/) — Hastie, Tibshirani & Friedman; a free classic on statistical learning.
* [Deep Learning](https://www.deeplearningbook.org/) — Goodfellow, Bengio & Courville; foundational neural-network reference.
* [Stanford CS229](https://cs229.stanford.edu/) — machine learning lecture notes and materials.
* [Dive into Deep Learning](https://d2l.ai/) — interactive and code-oriented deep learning text.
* [Attention Is All You Need](https://arxiv.org/abs/1706.03762) — Vaswani et al.; the transformer paper.
* [Reinforcement Learning: An Introduction](http://incompleteideas.net/book/the-book-2nd.html) — Sutton & Barto; a foundational text, available online.
* [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) — a visual companion for the transformer architecture.

## What advanced study adds

Specialize after the foundations: causal inference, information retrieval, speech, vision, robotics, probabilistic modeling, representation learning, interpretability, or reinforcement learning. Read papers by identifying the question, assumptions, method, baseline, evidence, and limitations. Reproduce a small result before trusting a headline.

Expertise includes being able to say “the evidence does not establish that.” Keep model capability, benchmark score, and real-world impact as separate claims.
