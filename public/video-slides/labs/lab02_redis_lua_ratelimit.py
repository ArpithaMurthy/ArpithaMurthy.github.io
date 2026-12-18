"""Lab 02: Atomic Redis Lua Token Bucket + Exponential Backoff with Full Jitter.

Prereq: pip install redis
Run:    python3 lab02_redis_lua_ratelimit.py
"""
from __future__ import annotations

import random
import time
import redis

TOKEN_BUCKET_LUA = """
local key = KEYS[1]
local capacity = tonumber(ARGV[1])
local refill_per_ms = tonumber(ARGV[2])
local now_ms = tonumber(ARGV[3])
local requested = tonumber(ARGV[4])

local data = redis.call("HMGET", key, "tokens", "last_ms")
local tokens = tonumber(data[1])
local last_ms = tonumber(data[2])

if tokens == nil then
  tokens = capacity
  last_ms = now_ms
else
  local elapsed = math.max(0, now_ms - last_ms)
  tokens = math.min(capacity, tokens + elapsed * refill_per_ms)
  last_ms = now_ms
end

local allowed = 0
if tokens >= requested then
  tokens = tokens - requested
  allowed = 1
end

redis.call("HMSET", key, "tokens", tokens, "last_ms", last_ms)
redis.call("PEXPIRE", key, math.ceil(capacity / refill_per_ms) * 2)
return {allowed, tostring(tokens)}
"""


def full_jitter_sleep(attempt: int, base: float = 0.05, cap: float = 2.0) -> float:
    """Spread client retries uniformly across [0, min(cap, base * 2^attempt)]."""
    ceiling = min(cap, base * (2 ** attempt))
    return random.uniform(0.0, ceiling)


def main() -> None:
    r = redis.Redis(host="localhost", port=6379, decode_responses=True)
    bucket = r.register_script(TOKEN_BUCKET_LUA)

    key = "ratelimit:user:1042"
    r.delete(key)

    capacity = 5
    refill_per_sec = 2.0
    for i in range(1, 10):
        now_ms = int(time.monotonic() * 1000)
        allowed, rem = bucket(keys=[key], args=[capacity, refill_per_sec / 1000.0, now_ms, 1])
        status = "200 OK" if int(allowed) == 1 else "429 RATE_LIMITED"
        print(f"Req {i:02d}: {status:16s} | remaining_tokens={float(rem):.2f}")
        if int(allowed) == 0:
            delay = full_jitter_sleep(attempt=1)
            print(f"  -> backing off {delay*1000:.0f}ms (Full Jitter)")
            time.sleep(delay)


if __name__ == "__main__":
    main()
