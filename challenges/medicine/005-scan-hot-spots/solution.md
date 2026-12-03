# Neighbours and edges

For every cell, look at the four cells around it. The hard part is the edge: a cell in the top row has no neighbour above, and reading `grid[-1][c]` would crash. Check that each neighbour is inside the grid before comparing.

```java
Scanner in = new Scanner(System.in);
int rows = in.nextInt();
int cols = in.nextInt();
int[][] grid = new int[rows][cols];
for (int r = 0; r < rows; r++)
  for (int c = 0; c < cols; c++)
    grid[r][c] = in.nextInt();

int[] dr = {-1, 1, 0, 0};
int[] dc = {0, 0, -1, 1};
int hotSpots = 0;
for (int r = 0; r < rows; r++) {
  for (int c = 0; c < cols; c++) {
    boolean hot = true;
    for (int k = 0; k < 4; k++) {
      int nr = r + dr[k];
      int nc = c + dc[k];
      boolean inside = nr >= 0 && nr < rows && nc >= 0 && nc < cols;
      if (inside && grid[nr][nc] >= grid[r][c]) {
        hot = false;
      }
    }
    if (hot) hotSpots++;
  }
}
System.out.println(hotSpots);
```

The `dr` and `dc` arrays list the four directions, so one small loop replaces four almost identical `if` statements. **O(rows × cols)** time.
