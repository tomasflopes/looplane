# Caesar Cipher

The Caesar cipher is one of the oldest ways of hiding a message. Every letter is replaced by the letter a fixed number of places **further along** the alphabet, wrapping round from `Z` back to `A`. With a shift of 3, `A` becomes `D`, `B` becomes `E`, and `Y` becomes `B`.

You have intercepted a message and you know the shift. **Decode it** by moving every letter the same number of places **back**. Spaces stay exactly where they are.

The first line of your input is the shift, from 1 to 25. The second line is the encrypted message, in capital letters and spaces. Submit the decoded message on one line.

Example input:

```text
3
KHOOR ZRUOG
```

Moving every letter back by 3 gives `HELLO WORLD`.
