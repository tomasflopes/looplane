# Rate Limiter

Attackers often try to [guess passwords](https://en.wikipedia.org/wiki/Brute-force_attack) by sending thousands of requests very fast. To slow them down, a [server](https://en.wikipedia.org/wiki/Server_%28computing%29) limits how many requests one [address](https://en.wikipedia.org/wiki/IP_address) may make in a minute. This is called a [**rate limiter**](https://developer.mozilla.org/en-US/docs/Glossary/Rate_limit) and this one follows a single rule:

> A request is **accepted** only if fewer than `K` requests were **accepted** in the 60 seconds before it. Otherwise it is **rejected**.

Two details decide the answer:

- "In the 60 seconds before it" means less than 60 seconds earlier. A request that is exactly 60 seconds older no longer counts. Requests in the same second do count.
- Only **accepted** requests count towards the limit. A rejected request is ignored completely, so hammering the server doesn't make the wait any longer.

You have every request from one address, in time order. How many were rejected?

## Input

The first line is `K`. The second line says how many requests there are. Each line after that is the time of one request, as `HH:MM:SS`. Several requests can share the same second.

## Output

The number of rejected requests.

## Example 1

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

| Request  | Accepted in the 60 s before it          | Result   |
| -------- | --------------------------------------- | -------- |
| 10:00:00 | none                                    | accepted |
| 10:00:10 | 10:00:00                                | accepted |
| 10:00:20 | 10:00:00, 10:00:10                      | rejected |
| 10:00:59 | 10:00:00, 10:00:10                      | rejected |
| 10:01:00 | 10:00:10 (10:00:00 is exactly 60 s old) | accepted |
| 10:01:05 | 10:00:10, 10:01:00                      | rejected |

The answer is `3`.

## Example 2

```text
3
7
12:00:00
12:00:00
12:00:00
12:00:00
12:00:30
12:01:00
12:01:00
```

The first three requests at 12:00:00 are accepted, which uses up the limit. The fourth one in that same second is rejected and so is the one at 12:00:30. At 12:01:00 the three accepted requests are exactly 60 seconds old, so they no longer count. Both requests at 12:01:00 are accepted. The answer is `2`.
