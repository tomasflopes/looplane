# Repair the Byte

A grid of bytes was sent over a noisy network. Every value is written in **hexadecimal** (base 16) with two digits, from `00` to `FF`. For example, `0A` is 10, `3C` is 60 and `FF` is 255.

To detect damage, the sender added **checksums**:

- At the end of every row, the **row checksum**: the sum of that row's values, modulo 256.
- Below the grid, one extra line with a **column checksum** for every column, worked out the same way.

On the way, **exactly one** data value was damaged. The checksums themselves arrived intact. Find the damaged value **and repair it**: work out what the value must have been for its row checksum to be right again.

Submit the row and the column of the damaged value (counting from **1**) and its **original** value as two hexadecimal digits in capitals, separated by single spaces.

Your input starts with the number of data rows `R` and data columns `C`, in ordinary decimal. Then come `R` lines, each with `C` data values and that row's checksum. The last line has the `C` column checksums.

Example input:

```text
2 3
0A 14 1E 3C
28 37 3C 96
32 46 5A
```

Row 2 adds up to 40 + 55 + 60 = 155, but its checksum `96` is 150. Column 2 adds up to 20 + 55 = 75, but its checksum `46` is 70. So the damaged value is in row 2, column 2. It is 5 too big, so it was 55 − 5 = 50, which is `32` in hexadecimal. The answer is `2 2 32`.
