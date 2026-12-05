# Shuffle Repeats

A music app's shuffle picks songs at random, so the same song can come back. You have a long listening session and want to measure two things:

1. **Repeats**: how many plays were of a song that had **already been played** earlier in the session.
2. **The longest fresh stretch**: the most plays **in a row** in which no song appears twice.

Songs are numbered from 1 to `S`, the size of the library. Your input starts with `S` and the number of plays, then the song number of each play, in order. Submit the two numbers.

Example input:

```text
5 8
1 2 3 1 4 5 2 3
```

- The plays at positions 4, 7 and 8 (songs 1, 2 and 3) are repeats, so there are 3.
- `2 3 1 4 5` has no song twice and is 5 plays long. Adding the next play, song 2, would repeat.

The answer is `3 5`.
