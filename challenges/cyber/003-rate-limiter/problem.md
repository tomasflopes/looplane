# Rate Limiter

To slow down attackers, a server limits how fast one address can send requests. The rule is:

> A request is **accepted** only if **fewer than `K`** requests were **accepted** in the **60 seconds before it**. Otherwise it is **rejected**.

"In the 60 seconds before it" means less than 60 seconds earlier: a request exactly 60 seconds older no longer counts. **Rejected requests never count** towards the limit.

You have every request from one address, in time order. How many were rejected?

Your input starts with `K`, then the number of requests, then one request time per line as `HH:MM:SS`. Several requests can share the same second.

Example input:

```text
2
6
10:00:00
10:00:10
10:00:20
10:00:59
10:01:00
10:01:05
```

- `10:00:00` and `10:00:10` are accepted.
- `10:00:20` and `10:00:59` are rejected: 2 requests were already accepted in the last 60 seconds.
- `10:01:00` is accepted: `10:00:00` is now exactly 60 seconds old and no longer counts, so only 1 accepted request is recent.
- `10:01:05` is rejected: `10:00:10` and `10:01:00` are both recent.

The answer is `3`.
