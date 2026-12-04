# Brute Force Alert

A login server records every sign-in attempt: the time, the user's ID number and the result, `OK` or `FAIL`. Attempts from all users are mixed together, in time order.

The security team's rule is:

> A user is **flagged** when they have `K` **failed** attempts where the last one comes **less than `W` seconds** after the first.

Successful logins in between do not reset anything. Only that user's own failures count.

Work out how many different users get flagged, and the time of the **first alarm**: the earliest moment any user's `K`-th failure inside such a window happened. Submit the number of flagged users and that time, as `HH:MM:SS`, on one line separated by one space. If nobody is flagged, submit `0 --:--:--`.

Your input starts with `K` and `W`, then the number of attempts, then one attempt per line.

Example input:

```text
3 60
7
10:00:00 4 FAIL
10:00:20 7 FAIL
10:00:30 4 FAIL
10:00:40 4 OK
10:00:55 4 FAIL
10:01:10 7 FAIL
10:02:00 7 FAIL
```

User 4 fails at 10:00:00, 10:00:30 and 10:00:55. The third failure is 55 seconds after the first, so user 4 is flagged at 10:00:55. User 7's failures are at 10:00:20, 10:01:10 and 10:02:00: 100 seconds apart, so no alarm. The answer is `1 10:00:55`.
