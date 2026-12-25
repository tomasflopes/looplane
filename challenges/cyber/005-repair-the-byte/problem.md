# Repair the Byte

A grid of [bytes](https://en.wikipedia.org/wiki/Byte) was sent over a noisy network and one value was [damaged on the way](https://en.wikipedia.org/wiki/Data_corruption). Your job is to find it and put it back.

## Hexadecimal

Every value is a byte, a number from 0 to 255, written in [**hexadecimal**](https://en.wikipedia.org/wiki/Hexadecimal) (base 16) with two digits. Hexadecimal uses the digits `0` to `9` and then `A` to `F` for 10 to 15. A two-digit value is worth first digit × 16 + second digit:

| Hex  | Decimal            |
| ---- | ------------------ |
| `0A` | 0 × 16 + 10 = 10   |
| `3C` | 3 × 16 + 12 = 60   |
| `96` | 9 × 16 + 6 = 150   |
| `FF` | 15 × 16 + 15 = 255 |

## Checksums

To detect damage, the sender added [**checksums**](https://en.wikipedia.org/wiki/Checksum):

- At the end of each row, a **row checksum**: the sum of the row's values, [modulo](https://en.wikipedia.org/wiki/Modulo) 256. "Modulo 256" means the remainder after dividing by 256, so a sum of 310 gives a checksum of 54.
- Under the grid, one extra line with a **column checksum** for each column, worked out the same way.

Exactly one data value was changed on the way. The checksums themselves arrived intact. So exactly one row and one column will have a sum that doesn't match its checksum and the damaged value is where they cross.

To repair it, work out what that value must have been for its row to add up to the checksum again.

## Input

The first line has the number of data rows and data columns, in ordinary decimal. Then come the rows, each with its data values followed by the row checksum. The last line has the column checksums.

## Output

The row and column of the damaged value, counting from 1 and its **original** value as two hexadecimal digits in capitals. Separate them with spaces.

## Example 1

```text
2 3
0A 14 1E 3C
28 37 3C 96
32 46 5A
```

In decimal, the grid is:

```text
10 20 30 | 60
40 55 60 | 150
---------
50 70 90
```

- Row 1 adds up to 60, which matches. Row 2 adds up to 155, but its checksum says 150.
- Column 1 adds up to 50 and column 3 to 90, which match. Column 2 adds up to 75, but its checksum says 70.

So the damaged value is in row 2, column 2. It's 5 too big, so it was 55 − 5 = 50, which is `32` in hexadecimal. The answer is `2 2 32`.

## Example 2

```text
2 2
C8 6E 2C
32 3C 6E
FA A0
```

In decimal:

```text
200 110 | 44
 50  60 | 110
--------
250 160
```

Row 1 adds up to 310 and 310 mod 256 is 54, but the checksum says 44. Column 2 adds up to 170, but its checksum says 160. So row 1, column 2 is 10 too big and it was 100, which is `64`. The answer is `1 2 64`.
