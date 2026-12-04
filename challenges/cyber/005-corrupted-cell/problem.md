# The Corrupted Cell

A grid of bytes (whole numbers from 0 to 255) was sent over a noisy network. To detect damage, the sender added **checksums**:

- At the end of every row, the **row checksum**: the sum of that row's values, modulo 256 (the remainder after dividing by 256).
- Below the grid, one extra line with a **column checksum** for every column, worked out the same way.

On the way, **exactly one** data value was damaged. The checksums themselves arrived intact. Find the damaged value: its row is the only one whose checksum no longer matches, and its column is the only column that no longer matches.

Your input starts with a line holding the number of data rows `R` and data columns `C`. Then come `R` lines, each with `C` data values followed by that row's checksum. The last line has the `C` column checksums.

Submit the row and the column of the damaged value, counting from **1**, separated by one space.

Example input:

```text
2 3
10 20 30 60
40 55 60 150
50 70 90
```

Row 2 adds up to 155, but its checksum says 150. Column 2 adds up to 75, but its checksum says 70. The answer is `2 2`.
