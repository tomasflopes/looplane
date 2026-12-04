# Vigenère Cipher

A Caesar cipher shifts every letter by the same amount, which makes it easy to break. The **Vigenère cipher** fixes that with a **keyword**: each letter of the message gets its own shift, taken from the keyword.

- The keyword's letters stand for shifts: `A` = 0, `B` = 1, … `Z` = 25.
- The 1st letter of the message is shifted by the keyword's 1st letter, the 2nd by its 2nd letter, and so on. When the keyword runs out, it starts again from its first letter.
- **Spaces are not encrypted**, and they **do not use up** a keyword letter.

To encrypt, each letter is shifted **forward**, wrapping from `Z` back to `A`. You have the keyword and an encrypted message: **decode** it by shifting each letter **back**.

Your input has two lines: the keyword, then the encrypted message in capital letters and spaces. Submit the decoded message on one line.

Example input:

```text
KEY
RIJVS UYVJN
```

The shifts are K = 10, E = 4, Y = 24, repeating: `R` back 10 is `H`, `I` back 4 is `E`, `J` back 24 is `L`, `V` back 10 is `L`, `S` back 4 is `O`. The space is skipped, so `U` uses the next key letter, Y, and becomes `W`. The answer is `HELLO WORLD`.
