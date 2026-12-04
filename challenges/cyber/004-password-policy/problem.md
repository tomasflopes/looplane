# Password Policy

A company has just introduced a password policy. A password is **strong** only if it follows **all five** rules:

1. It is at least **10 characters** long.
2. It has at least one **uppercase** letter (`A` to `Z`).
3. It has at least one **lowercase** letter (`a` to `z`).
4. It has at least one **digit** (`0` to `9`).
5. It has at least one **symbol** from this list: `! @ # $ % & *`

Count how many passwords in the list are strong.

The first line of your input is how many passwords follow. Each line after that is one password. Passwords never contain spaces.

Example input:

```text
4
Tr0ub4dor&3x
password123
Sh0rt!A
C0rrect#Horse
```

`password123` has no uppercase letter and no symbol. `Sh0rt!A` is only 7 characters long. The other two pass every rule, so the answer is `2`.
