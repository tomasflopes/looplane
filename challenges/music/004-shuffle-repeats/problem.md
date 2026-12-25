# Shuffle Repeats

A music app's [shuffle](https://en.wikipedia.org/wiki/Shuffle_play) picks songs at random, so the same song can come up again. You have a long listening session and want to measure two things:

1. **Repeats**: how many plays were of a song that had already been played earlier in the session.
2. **The longest fresh stretch**: the most plays in a row in which no song appears twice.

Songs are numbered from 1 to `S`, where `S` is the size of the library.

## Input

The first line has `S` and the number of plays. The second line has the song number of each play, in order.

## Output

Two numbers separated by a space: the number of repeats, then the length of the longest fresh stretch.

## Example 1

```text
5 8
1 2 3 1 4 5 2 3
```

- The 4th play (song 1), the 7th (song 2) and the 8th (song 3) were all played before. That's 3 repeats.
- `2 3 1 4 5` has no song twice and is 5 plays long. Adding the next play, song 2, would repeat a song and so would adding the song 1 in front.

The answer is `3 5`.

## Example 2

```text
4 7
2 2 3 4 1 3 2
```

The 2nd play repeats song 2, the 6th repeats song 3 and the 7th repeats song 2 again, so there are 3 repeats. The stretch `2 3 4 1`, from the 2nd play to the 5th, has 4 different songs. The answer is `3 4`.
