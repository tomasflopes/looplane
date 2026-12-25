# Piano Roll

A [**piano roll**](https://en.wikipedia.org/wiki/Piano_roll) shows music as a grid. Each row is one [pitch](https://en.wikipedia.org/wiki/Pitch_%28music%29) (one key on the piano) and each column is one moment in time, going from left to right. Each cell is one of:

- `0`: the pitch is silent.
- `1`: the pitch is sounding.
- `2`: the pitch is **struck**. A new note starts here, even if the same pitch was already sounding a moment before.

A [**note**](https://en.wikipedia.org/wiki/Musical_note) is a stretch of sounding cells in one row. It starts at a `2`, or at a `1` that comes straight after a `0` or at the start of the row. It continues through the `1`s that follow and it ends at a `0`, at the next `2`, or at the end of the row. The **length** of a note is the number of cells it covers.

For example, the row `1 1 2 1 0 2` holds three notes: `1 1` (length 2), then `2 1` (length 2, because the `2` starts a new note), then the final `2` (length 1).

Find three things:

1. How many notes there are in the whole grid.
2. The length of the longest note.
3. How many columns are [**chords**](https://en.wikipedia.org/wiki/Chord_%28music%29): moments when 3 or more pitches are sounding at once. Both `1` and `2` count as sounding.

## Input

The first line has the number of rows and columns. Each line after that is one row of the grid.

## Output

Three numbers separated by spaces: the number of notes, the longest note and the number of chord columns.

## Example 1

```text
3 6
1 1 2 1 0 2
0 1 1 1 1 0
2 2 0 1 0 0
```

- Row 1 has 3 notes, as explained above.
- Row 2 has 1 note of length 4.
- Row 3 has 3 notes: `2`, then `2` (struck again), then the `1` on its own. Each has length 1.

So there are 7 notes and the longest is 4. Columns 2 and 4 have all three pitches sounding, so there are 2 chords. The answer is `7 4 2`.

## Example 2

```text
3 3
2 2 2
1 1 1
0 1 2
```

Row 1 is struck three times, so it's 3 notes of length 1. Row 2 is a single note of length 3. Row 3 has a `1` and then a `2`, which makes 2 notes. Columns 2 and 3 have three pitches sounding. The answer is `6 3 2`.
