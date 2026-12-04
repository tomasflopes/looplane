# Festival Block

The city is a grid of intersections, and a camera at each one counted the cars that passed in an hour. The council wants to close a **`K` × `K` square** of intersections for a street festival. To plan the diversions, it needs the square with the **most traffic**.

Some intersections are already closed for **roadworks**, shown as `-1`. The festival square **cannot include** any of them.

Find the open `K` × `K` square with the largest total. Submit the total, then the row and the column of its **top-left** cell, all separated by single spaces. Rows and columns are numbered from **1**. If several squares share the largest total, choose the one with the smallest row, and then the smallest column.

Your input starts with `K`, then a line with the number of rows and columns, then one line per row.

Example input:

```text
2
3 4
1 5 2 0
3 9 -1 4
2 2 8 5
```

Every 2 × 2 square that touches column 3 contains the roadworks. Of the two that remain, the one with top-left at row 1, column 1 has 1 + 5 + 3 + 9 = 18, and the one at row 2, column 1 has 3 + 9 + 2 + 2 = 16. The answer is `18 1 1`.
