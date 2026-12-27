# One table, four lookups per question

## The idea

Adding up the squares of a rectangle for every question works, but there is a smarter way: build one table up front that answers any rectangle with four lookups.

**The table.** Let `prefix[r][c]` be the total of all squares in the rectangle from the top-left corner of the grid down to row `r` and column `c`. It can be built one cell at a time:

```text
prefix[r][c] = grid[r][c] + prefix[r-1][c] + prefix[r][c-1] - prefix[r-1][c-1]
```

The two neighbouring totals overlap in the rectangle above and to the left, which got counted twice, so one copy is taken away. Row 0 and column 0 are all zeros, which keeps the formula working along the edges.

**A question.** For the rectangle `(r1, c1)` to `(r2, c2)`, start with the big prefix up to `(r2, c2)`. Take away the strip above the rectangle and the strip to its left, then add back the corner that was taken away twice:

```text
sum = prefix[r2][c2] - prefix[r1-1][c2] - prefix[r2][c1-1] + prefix[r1-1][c1-1]
```

Add every answer to a running total and keep the largest.

## Tracing the example

Example 1. The grid is 3 × 4 with rows `1 2 3 4`, `5 6 7 8` and `9 10 11 12`. The prefix table, with its zero row and column left out, is:

```text
 1  3  6 10
 6 14 24 36
15 33 54 78
```

For example `prefix[2][2] = 6 + 3 + 6 - 1 = 14`.

- Question `1 1 2 2`: `prefix[2][2] = 14`, and the strips above and to the left are 0. The answer is 14.
- Question `2 2 3 4`: `prefix[3][4] - prefix[1][4] - prefix[3][1] + prefix[1][1] = 78 - 10 - 15 + 1 = 54`.

The total is 14 + 54 = 68 and the largest is 54. The answer is 68 × 54 = `3672`.

## The code

```java
Scanner in = new Scanner(System.in);
List<int[]> lines = new ArrayList<>();
String line = in.nextLine();
while (!line.isEmpty()) {
  lines.add(Arrays.stream(line.split(" ")).mapToInt(Integer::parseInt).toArray());
  line = in.nextLine();
}
int[][] grid = lines.toArray(new int[0][]);
int rows = grid.length, cols = grid[0].length;
long[][] prefix = new long[rows + 1][cols + 1];
for (int r = 1; r <= rows; r++) {
  for (int c = 1; c <= cols; c++) {
    int stars = grid[r - 1][c - 1];
    prefix[r][c] = stars + prefix[r - 1][c] + prefix[r][c - 1] - prefix[r - 1][c - 1];
  }
}

long total = 0, largest = 0;
while (in.hasNextInt()) {
  int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt();
  long sum = prefix[r2][c2] - prefix[r1 - 1][c2] - prefix[r2][c1 - 1] + prefix[r1 - 1][c1 - 1];
  total += sum;
  largest = Math.max(largest, sum);
}
System.out.println(total * largest);
```

The loop reads rows until it meets the blank line, and what is left after that is the questions. `hasNextInt()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

Making the table has an extra row and column so that `r1 - 1` and `c1 - 1` are always valid, even for a rectangle that touches the edge of the grid.

Building the table is **O(rows × cols)**, and then every question takes four lookups, **O(1)**. That matters when there are many questions about the same grid.
