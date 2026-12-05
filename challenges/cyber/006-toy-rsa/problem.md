# Toy RSA

**RSA** encryption turns a message, written as a number `M`, into a secret number with one formula:

```text
C = M^E mod N
```

`N` is the **modulus** and `E` is the **exponent**. That is: multiply `M` by itself `E` times, keeping only the remainder after dividing by `N`.

`E` is between 10¹⁷ and 10¹⁸.

Encrypt every message and submit the **sum** of all the encrypted numbers `C`.

Your input starts with `N` and `E`. Then comes the number of messages, then the messages separated by spaces. `N` is below 2 × 10⁹, so the product of two numbers below `N` fits in a `long`.

Example input (with a small `E`):

```text
33 7
3
2 5 10
```

2⁷ = 128, and 128 mod 33 = 29. 5⁷ mod 33 = 14, and 10⁷ mod 33 = 10. The answer is `53`.
