# Sub-grids and index bounds

Every 2 × 2 block is fixed by its top-left cell `(r, c)`. Its four cells are `(r, c)`, `(r, c+1)`, `(r+1, c)` and `(r+1, c+1)`. The top-left cell can be anywhere **except the last row and the last column**, or the block would fall off the grid.

```java
Scanner in = new Scanner(System.in);
int rows = in.nextInt();
int cols = in.nextInt();
int[][] grid = new int[rows][cols];
for (int r = 0; r < rows; r++)
  for (int c = 0; c < cols; c++)
    grid[r][c] = in.nextInt();

int best = Integer.MIN_VALUE;
for (int r = 0; r < rows - 1; r++) {
  for (int c = 0; c < cols - 1; c++) {
    int sum = grid[r][c] + grid[r][c + 1] + grid[r + 1][c] + grid[r + 1][c + 1];
    best = Math.max(best, sum);
  }
}
System.out.println(best);
```

The loop bounds `rows - 1` and `cols - 1` are the whole trick: get them wrong and you read outside the array. **O(rows × cols)** time.
