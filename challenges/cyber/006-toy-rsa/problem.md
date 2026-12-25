# Toy RSA

[**RSA**](https://www.britannica.com/topic/RSA-encryption) is one of the most widely used kinds of [encryption](https://en.wikipedia.org/wiki/Encryption). To encrypt a message, you first turn it into a number `M` and then compute:

```text
C = M^E mod N
```

`N` is called the **modulus** and `E` the **exponent**. `M^E` means `M` multiplied by itself `E` times and [`mod N`](https://en.wikipedia.org/wiki/Modulo) means the remainder after dividing by `N`. `C` is the encrypted message.

The powers get huge very fast, but you never need the whole number. The remainder of a product only depends on the remainders of what you multiply, so you can take `mod N` after every multiplication and keep the numbers small. For example, with `N = 33`: 2⁵ = 32 and 2⁶ = 32 × 2 = 64, which is 31 mod 33. Then 2⁷ is 31 × 2 = 62, which is 29 mod 33.

Encrypt every message and add up all the encrypted numbers `C`.

`E` is between 10¹⁷ and 10¹⁸. `N` is less than 2 × 10⁹, so the product of two numbers smaller than `N` still fits in a `long`.

## Input

The first line has `N` and `E`. The second line says how many messages there are and the third line has the messages, separated by spaces.

## Output

The sum of the encrypted messages.

## Example 1

```text
33 7
3
2 5 10
```

- 2⁷ = 128 and 128 mod 33 = 29.
- 5⁷ = 78125 and 78125 mod 33 = 14.
- 10⁷ = 10000000 and 10000000 mod 33 = 10.

29 + 14 + 10 = 53. The answer is `53`.

## Example 2

```text
10 13
2
3 4
```

Mod 10 is just the last digit. The powers of 3 end in 3, 9, 7, 1, then repeat, so 3¹³ ends in 3. The powers of 4 end in 4, 6, 4, 6, …, so 4¹³ ends in 4. The answer is `7`.
