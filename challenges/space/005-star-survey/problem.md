# Star Survey

A [sky survey](https://en.wikipedia.org/wiki/Astronomical_survey) divides a patch of the sky into a grid of small squares. For each square it records how many stars were counted there. Astronomers then ask many questions of the same form: how many stars are in this **rectangle** of squares?

Rectangles are described by their top-left square and their bottom-right square. Rows and columns are numbered from 1, and both corners are part of the rectangle. For example, in this grid

```text
1 2 3 4
5 6 7 8
```

the rectangle with top-left `(1, 2)` and bottom-right `(2, 3)` holds the squares 2, 3, 6 and 7, so it has 18 stars.

Answer all the questions. Report the total of all the answers and the largest single answer.

## Input

The first line has the number of rows and columns of the grid. Each of the next lines is one row of the grid. After the grid comes a line with the number of questions, then one question per line: `r1 c1 r2 c2`, the top-left and the bottom-right squares. The top-left square is never below or to the right of the bottom-right square.

## Output

Two numbers separated by a space: the sum of all the answers, then the largest answer.

## Example 1

```text
3 4
1 2 3 4
5 6 7 8
9 10 11 12
2
1 1 2 2
2 2 3 4
```

- `1 1 2 2` covers 1, 2, 5 and 6, which is 14 stars.
- `2 2 3 4` covers 6, 7, 8, 10, 11 and 12, which is 54 stars.

The total is 68 and the largest is 54. The answer is `68 54`.

## Example 2

```text
2 2
3 0
0 4
3
1 1 2 2
1 2 1 2
2 2 2 2
```

The whole grid has 7 stars. The single square at row 1, column 2 has 0 and the single square at row 2, column 2 has 4. The total is 7 + 0 + 4 = 11 and the largest is 7. The answer is `11 7`.
