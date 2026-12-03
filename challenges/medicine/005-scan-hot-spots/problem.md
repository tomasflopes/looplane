# Scan Hot Spots

A medical scan is stored as a grid of brightness values from 0 to 9. Doctors want the software to highlight **hot spots**: cells that are **strictly brighter** than every one of their neighbours.

A cell's neighbours are the cells directly **above, below, left and right** of it (not diagonal). Cells on the edge of the grid have fewer neighbours, and a corner has only two. Count every hot spot in the scan.

The first line of your input is the number of rows and columns. Each line after that is one row of the grid.

Example input:

```text
3 4
5 2 3 3
1 4 1 8
0 2 6 7
```

The hot spots are the `5` in the top-left corner (neighbours 2 and 1), the `4` (neighbours 2, 1, 1 and 2) and the `8` (neighbours 3, 1 and 7). The two `3`s are equal, so neither is strictly brighter. The answer is `3`.
