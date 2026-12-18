"""Lab 04: Production Bounded ReAct Loop + Per-Provider Monotonic CircuitBreaker.

Demonstrates:
- Per-provider dataclass CircuitBreaker with time.monotonic()
- Bounded max_steps, cumulative token_budget, wall-clock deadline & duplicate-call breaker
- Safe JSONDecodeError recovery & msg.model_dump(exclude_none=True) history append
"""
from __future__ import annotations

from dataclasses import dataclass
import json
import time
from typing import Any


@dataclass
class CircuitBreaker:
    fail_threshold: int = 5
    cooldown_sec: float = 30.0
    failures: int = 0
    open_until: float = 0.0

    def allow_request(self) -> bool:
        return time.monotonic() >= self.open_until

    def record_success(self) -> None:
        self.failures = 0

    def record_failure(self) -> None:
        self.failures += 1
        if self.failures >= self.fail_threshold:
            self.open_until = time.monotonic() + self.cooldown_sec


def run_bounded_react(
    client: Any,
    model: str,
    tools: list[dict[str, Any]],
    tool_registry: dict[str, Any],
    user_prompt: str,
    breaker: CircuitBreaker,
    max_steps: int = 6,
    token_budget: int = 12000,
    timeout_sec: float = 20.0,
) -> dict[str, Any]:
    msgs: list[dict[str, Any]] = [
        {"role": "system", "content": "Solve using tools. Stop once verified."},
        {"role": "user", "content": user_prompt},
    ]
    seen_calls: set[tuple[str, str]] = set()
    tokens_used = 0
    deadline = time.monotonic() + timeout_sec

    for step in range(1, max_steps + 1):
        if time.monotonic() > deadline:
            return {"answer": None, "stop_reason": "deadline_exceeded", "steps": step - 1}
        if not breaker.allow_request():
            return {"answer": None, "stop_reason": "circuit_open", "steps": step - 1}

        try:
            resp = client.chat.completions.create(
                model=model,
                messages=msgs,
                tools=tools,
                temperature=0.0,
            )
            breaker.record_success()
        except Exception as exc:
            breaker.record_failure()
            return {"answer": None, "stop_reason": f"provider_error:{type(exc).__name__}", "steps": step}

        tokens_used += getattr(resp.usage, "total_tokens", 0)
        msg = resp.choices[0].message
        msgs.append(msg.model_dump(exclude_none=True))

        if not msg.tool_calls:
            return {"answer": msg.content, "stop_reason": "completed", "steps": step, "tokens": tokens_used}

        for tc in msg.tool_calls:
            try:
                args = json.loads(tc.function.arguments)
                sig = (tc.function.name, json.dumps(args, sort_keys=True))
            except json.JSONDecodeError as err:
                msgs.append({
                    "role": "tool",
                    "tool_call_id": tc.id,
                    "content": json.dumps({"error": f"Invalid JSON arguments: {err}"}),
                })
                continue

            if sig in seen_calls:
                return {"answer": None, "stop_reason": "duplicate_tool_loop", "steps": step}
            seen_calls.add(sig)

            fn = tool_registry.get(tc.function.name)
            result = fn(**args) if fn else {"error": f"Unknown tool: {tc.function.name}"}
            msgs.append({"role": "tool", "tool_call_id": tc.id, "content": json.dumps(result)})

        if tokens_used > token_budget:
            return {"answer": None, "stop_reason": "token_budget_exceeded", "steps": step}

    return {"answer": None, "stop_reason": "max_steps", "steps": max_steps}
