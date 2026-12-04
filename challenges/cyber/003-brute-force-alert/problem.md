# Brute Force Alert

A login server records every sign-in attempt as a line with the **username** and the **result**, `OK` or `FAIL`. Attempts from different users are mixed together in the order they happened.

An account is **flagged** if it ever has **3 or more failed attempts in a row**. Only that user's own attempts count towards the streak: lines from other users in between do not break it, but a successful login by the same user resets it to zero.

How many different accounts get flagged? An account counts once, however many times it hits the limit.

The first line of your input is how many attempts follow. Each line after that is one attempt.

Example input:

```text
7
ana FAIL
rui FAIL
ana FAIL
rui OK
ana FAIL
rui FAIL
rui FAIL
```

`ana` fails three times in a row, so she is flagged. `rui` fails, logs in, then fails twice: his longest streak is 2. The answer is `1`.
