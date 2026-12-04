# Piano Roll

Music software shows a song as a **piano roll**: a grid where each **row** is a pitch and each **column** is a moment in time. A cell is `1` if that pitch is sounding at that moment and `0` if it is silent.

A **note** is a run of consecutive `1`s in the same row. `1 1 1` is one long note, and `1 0 1` is two short notes.

Work out two things:

1. How many **notes** the song has in total.
2. The **busiest moment**: the column with the most pitches sounding at once. Columns are numbered from **1**. If there is a tie, choose the earliest column.

The first line of your input is the number of pitches (rows) and time steps (columns). Each line after that is one row. Submit both numbers on one line, separated by one space: the number of notes first.

Example input:

```text
3 6
1 1 0 1 1 1
0 1 1 1 0 0
1 0 0 1 0 1
```

Row 1 has 2 notes, row 2 has 1 and row 3 has 3, so there are 6 notes. Column 4 has three `1`s, more than any other column. The answer is `6 4`.
