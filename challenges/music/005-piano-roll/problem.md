# Piano Roll

A **piano roll** shows music as a grid. Each row is one pitch and each column is one time step, from left to right. Each cell is one of:

- `0`: the pitch is silent.
- `1`: the pitch is sounding.
- `2`: the pitch is **struck**: a new note starts here, even if the same pitch was already sounding just before.

A **note** is a run of sounding cells in one row. It starts at a `2`, or at a `1` that comes right after a `0` (or at the start of the row). It goes on through the `1`s that follow, and ends at a `0`, at the next `2`, or at the end of the row. Its **length** is how many cells it covers.

Find three things:

1. How many **notes** there are.
2. The length of the **longest** note.
3. How many columns are **chords**: time steps where **3 or more** pitches are sounding.

Your input starts with the number of rows and columns, then the grid, one row per line. Submit the three numbers.

Example input:

```text
3 6
1 1 2 1 0 2
0 1 1 1 1 0
2 2 0 1 0 0
```

- Row 1 has 3 notes: `1 1`, then `2 1` (struck again), then `2`.
- Row 2 has 1 note of length 4.
- Row 3 has 3 notes: `2`, then `2`, then `1`, each of length 1.
- Columns 2 and 4 have 3 pitches sounding.

The answer is `7 4 2`.
