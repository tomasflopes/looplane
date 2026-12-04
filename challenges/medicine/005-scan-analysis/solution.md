# Two neighbourhoods

Both checks look around each cell, but with different neighbourhoods: all 8 cells for hot spots, only 4 for edges. A small helper that says whether a position is inside the grid keeps the bounds checks in one place.

```java
static int rows, cols;
static int[][] grid;

static boolean inside(int r, int c) {
  return r >= 0 && r < rows && c >= 0 && c < cols;
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int t = in.nextInt();
  rows = in.nextInt();
  cols = in.nextInt();
  grid = new int[rows][cols];
  for (int r = 0; r < rows; r++)
    for (int c = 0; c < cols; c++)
      grid[r][c] = in.nextInt();

  int[] dr4 = {-1, 1, 0, 0};
  int[] dc4 = {0, 0, -1, 1};
  int hot = 0, edge = 0;
  for (int r = 0; r < rows; r++) {
    for (int c = 0; c < cols; c++) {
      int v = grid[r][c];
      if (v < t) continue;

      boolean peak = true;
      for (int dr = -1; dr <= 1; dr++)
        for (int dc = -1; dc <= 1; dc++) {
          if (dr == 0 && dc == 0) continue;
          if (inside(r + dr, c + dc) && grid[r + dr][c + dc] >= v) peak = false;
        }
      if (peak) hot++;

      for (int k = 0; k < 4; k++) {
        int nr = r + dr4[k], nc = c + dc4[k];
        if (inside(nr, nc) && grid[nr][nc] < t) {
          edge++;
          break;
        }
      }
    }
  }
  System.out.println(hot + " " + edge);
}
```

Two nested loops from −1 to 1 visit the 3 × 3 block around a cell. Skipping `dr == 0 && dc == 0` leaves out the cell itself. The `break` makes sure an edge cell is counted once, however many dim neighbours it has. **O(rows × cols)** time.
