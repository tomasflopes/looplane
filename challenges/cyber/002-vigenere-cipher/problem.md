# Vigenère Cipher

The [Caesar cipher](https://en.wikipedia.org/wiki/Caesar_cipher) hides a message by shifting every letter by the same amount: with a shift of 3, `A` becomes `D`, `B` becomes `E` and `Z` wraps round to `C`. It's easy to break, because every letter moves the same way.

The [**Vigenère cipher**](https://en.wikipedia.org/wiki/Vigen%C3%A8re_cipher) makes that much harder by using a [**keyword**](https://en.wikipedia.org/wiki/Key_%28cryptography%29). Every letter of the message gets its own shift, taken from the keyword:

- Each letter of the keyword stands for a shift: `A` is 0, `B` is 1, `C` is 2 and so on up to `Z`, which is 25.
- The 1st letter of the message is shifted by the 1st letter of the keyword, the 2nd by the 2nd and so on. When the keyword runs out, it starts again from its first letter.
- Spaces are left as they are and they don't use up a letter of the keyword.

To [encrypt](https://en.wikipedia.org/wiki/Encryption), each letter is shifted **forward** in the alphabet, wrapping from `Z` back to `A`. You have the keyword and an encrypted message. Decode it by shifting every letter **back** by the same amounts, wrapping from `A` round to `Z`.

## Input

Two lines: the keyword, then the encrypted message. Both use only capital letters and the message also has spaces.

## Output

The decoded message, on one line.

## Example 1

```text
KEY
RIJVS UYVJN
```

The keyword gives the shifts K = 10, E = 4 and Y = 24, repeating:

```text
message:  R  I  J  V  S     U  Y  V  J  N
key:      K  E  Y  K  E     Y  K  E  Y  K
shift:   10  4 24 10  4    24 10  4 24 10
decoded:  H  E  L  L  O     W  O  R  L  D
```

`R` back 10 is `H`. `J` back 24 wraps past `A` and lands on `L`. The space is skipped, so `U` uses the next key letter, `Y`. The answer is `HELLO WORLD`.

## Example 2

```text
LEMON
LXFOPV EF RNHR
```

```text
message:  L  X  F  O  P  V     E  F     R  N  H  R
key:      L  E  M  O  N  L     E  M     O  N  L  E
decoded:  A  T  T  A  C  K     A  T     D  A  W  N
```

The answer is `ATTACK AT DAWN`.
