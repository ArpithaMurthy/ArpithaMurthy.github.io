# Data, Retrieval, and Grounding

Retrieval-augmented generation gives a model selected evidence at answer time, but the result depends on every step that turns source documents into authorized, relevant context. A grounded system must make retrieval quality and source limitations visible rather than treating a citation as proof.

## Follow a document through the pipeline

Documents are collected, parsed, divided into searchable units, embedded or indexed, retrieved for a query, ranked, and inserted into a model context. Each stage can lose meaning: tables may parse poorly, chunks may split a definition from its conditions, and ranking may miss a relevant passage.

Retrieval does not replace access control. Filter by the user's permissions in trusted application logic before exposing evidence to the model. Index freshness and deletion must also follow source-of-truth policies.

## Evaluate retrieval separately

For a small test set, label which passages should be found for each question. Measure whether relevant evidence appears in the top results before measuring generated answers. Then inspect whether answers faithfully use evidence, cite the right passage, and abstain when no adequate evidence exists.

Conflicting or outdated sources need explicit handling. A citation may be relevant but insufficient; a model can still misinterpret it. Keep the original source available to users and track provenance.

## Try it with public documents

Build a small index over a handful of public, licensed documents. Use questions with known answers, unanswerable questions, and two documents that disagree. Inspect the retrieved text before looking at the generated response. Change one design choice at a time.

## What to remember

Grounding is a data and retrieval problem as much as a generation problem. Measure retrieval, enforce permissions outside the model, preserve provenance, and show uncertainty when sources are missing or conflict.

### Further reading

* [Full Stack Deep Learning](https://fullstackdeeplearning.com/) — retrieval and language-model application material.
* [Designing Machine Learning Systems](https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/) — Chip Huyen.
* [AI Applications Engineering learning path](/articles/ai-applications-engineering/) — the full product lifecycle.
