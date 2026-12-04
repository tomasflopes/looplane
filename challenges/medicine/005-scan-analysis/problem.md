# Scan Analysis

A medical scan is a grid of brightness values from 0 to 9. Any cell with a value of **at least `T`** is **bright**. The software has to find two kinds of bright cells:

1. **Hot spots.** A bright cell that is **strictly brighter** than **all 8** of its neighbours: up, down, left, right **and** the four diagonals. Cells on the edge of the grid simply have fewer neighbours.
2. **Edge cells.** A bright cell where at least one of its **4** direct neighbours (up, down, left, right) is **not** bright. The outside of the grid does not count as a neighbour.

A bright cell can be both. Count each kind and submit both numbers on one line, separated by one space: hot spots first.

Your input starts with `T`, then a line with the number of rows and columns, then one line per row.

Example input:

```text
5
3 4
5 2 3 3
1 7 1 8
0 2 6 7
```

The bright cells are the `5`, the `7` in row 2, the `8`, the `6` and the `7` in row 3.

- Hot spots: the `7` in row 2 is brighter than all 8 cells around it, including the diagonal `5` and `6`. The `8` is brighter than its 5 neighbours. The `5` has a `7` diagonally next to it, the `6` has the `7` above-left, and the `7` in row 3 has the `8` above it. That gives 2.
- Edge cells: the `5`, the `7` in row 2, the `8` and the `6` all have a dim cell directly next to them. The `7` in row 3 is surrounded only by the `8`, the `6` and the outside, so it is not an edge cell. That gives 4.

The answer is `2 4`.
