# Plate Check

A car park camera reads number plates, but it sometimes misreads them. A Portuguese plate has **three pairs** of characters separated by hyphens, like `AB-12-CD`. Each pair is either two **capital letters** or two **digits**, and only these four layouts exist:

| Layout     | Example    |
| ---------- | ---------- |
| `AA-00-00` | `XZ-34-91` |
| `00-AA-00` | `12-BD-45` |
| `00-00-AA` | `07-88-LM` |
| `AA-00-AA` | `AB-12-CD` |

Here `A` stands for any capital letter and `0` for any digit. Anything else is a misread: a different layout like `AB-CD-12`, a pair that mixes letters and digits, lowercase letters, missing hyphens or the wrong length.

Count the plates that are **not** valid.

The first line of your input is how many plates follow. Each line after that is one plate.

Example input:

```text
6
AB-12-34
12-AB-34
AB-CD-12
12-34-56
ab-12-cd
AB-12-CD
```

`AB-CD-12` and `12-34-56` use layouts that do not exist, and `ab-12-cd` is in lowercase. The answer is `3`.
