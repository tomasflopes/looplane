# Brute Force Alert

A login server records every sign-in attempt: the time, the user's ID number and whether it worked (`OK`) or not (`FAIL`). The attempts of all users are mixed together in one [log](https://en.wikipedia.org/wiki/Logging_%28computing%29), in time order.

Someone [trying lots of passwords](https://en.wikipedia.org/wiki/Brute-force_attack) for one account produces a burst of failures. The security team uses this rule to spot it:

> A user is **flagged** when they have `K` failed attempts in a row of their own failures, where the last of the `K` comes **less than `W` seconds** after the first.

Some details:

- Only that user's own failures count. Other users' attempts in between don't matter.
- A successful login in between doesn't reset anything. It's simply ignored.
- "Less than `W` seconds" is strict: exactly `W` seconds apart is too slow.
- The **alarm** for a user goes off at the time of the failure that completes their first such group.

Work out how many different users get flagged and the time of the first alarm of the day.

## Input

The first line has `K` and `W`. The second line says how many attempts there are. Each line after that is one attempt: the time as `HH:MM:SS`, the user ID and `OK` or `FAIL`.

## Output

The number of flagged users and the time of the first alarm as `HH:MM:SS`, separated by a space. If nobody is flagged, output `0 --:--:--`.

## Example 1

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

Sorting the failures by user:

- User 4 fails at 10:00:00, 10:00:30 and 10:00:55. The third failure is 55 seconds after the first, which is less than 60. The successful login at 10:00:40 doesn't change anything. Flagged at 10:00:55.
- User 7 fails at 10:00:20, 10:01:10 and 10:02:00. The third failure is 100 seconds after the first. Not flagged.

The answer is `1 10:00:55`.

## Example 2

```text
2 30
5
09:00:00 1 FAIL
09:00:10 2 FAIL
09:00:30 1 FAIL
09:00:35 2 FAIL
09:00:40 1 FAIL
```

- User 1's first two failures are exactly 30 seconds apart, which isn't less than 30. But the 2nd and 3rd are 10 seconds apart, so user 1 is flagged at 09:00:40.
- User 2's two failures are 25 seconds apart, so user 2 is flagged at 09:00:35.

Two users are flagged and the first alarm is at 09:00:35. The answer is `2 09:00:35`.

## Example 3

```text
2 10
3
09:00:00 1 FAIL
09:00:10 1 FAIL
09:00:20 1 OK
```

The two failures are exactly 10 seconds apart, so nobody is flagged. The answer is `0 --:--:--`.
