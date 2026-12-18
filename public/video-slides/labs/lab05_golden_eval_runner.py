"""Lab 05: Deterministic AI Eval Runner + Retrieval Metrics + pass^k Reliability Check.

Run standalone with zero external dependencies:
    python3 lab05_golden_eval_runner.py
"""
from __future__ import annotations

import math


def retrieval_metrics(retrieved_ids: list[str], gold_ids: set[str], k: int = 5) -> dict[str, float]:
    top_k = retrieved_ids[:k]
    hits = [idx + 1 for idx, doc_id in enumerate(top_k) if doc_id in gold_ids]
    precision_at_k = len(hits) / max(1, len(top_k))
    recall_at_k = len(hits) / max(1, len(gold_ids))
    mrr = (1.0 / hits[0]) if hits else 0.0
    return {"precision@k": precision_at_k, "recall@k": recall_at_k, "mrr": mrr}


def reliability_curves(single_trial_pass: float, k: int) -> dict[str, float]:
    pass_at_k = 1.0 - (1.0 - single_trial_pass) ** k
    pass_pow_k = single_trial_pass ** k
    return {f"pass@{k}": pass_at_k, f"pass^{k}": pass_pow_k}


def safe_p95(latencies_ms: list[float]) -> float:
    if not latencies_ms:
        return 0.0
    ordered = sorted(latencies_ms)
    idx = max(0, int(0.95 * (len(ordered) - 1)))
    return ordered[idx]


def main() -> None:
    cases = [
        {"retrieved": ["d4", "d2", "d9", "d1", "d7"], "gold": {"d2", "d7"}, "ok": True,  "ms": 140},
        {"retrieved": ["d8", "d1", "d3", "d5", "d6"], "gold": {"d1"},       "ok": True,  "ms": 210},
        {"retrieved": ["d9", "d8", "d4", "d5", "d6"], "gold": {"d2"},       "ok": False, "ms": 890},
    ]
    recalls = [retrieval_metrics(c["retrieved"], c["gold"], k=5)["recall@k"] for c in cases]
    mrrs = [retrieval_metrics(c["retrieved"], c["gold"], k=5)["mrr"] for c in cases]
    pass_rate = sum(1 for c in cases if c["ok"]) / len(cases)
    p95 = safe_p95([c["ms"] for c in cases])

    print(f"Mean Recall@5: {sum(recalls)/len(recalls):.2%}")
    print(f"Mean MRR:      {sum(mrrs)/len(mrrs):.3f}")
    print(f"Pass Rate:     {pass_rate:.1%} | P95 Latency: {p95:.0f}ms")
    print("At p=0.85, k=5:", reliability_curves(0.85, 5))


if __name__ == "__main__":
    main()
