# Searching every square, with a veto

Try every top-left corner where a `K` × `K` square fits. For each one, add up its cells, but stop as soon as you find a `-1`, because that square is not allowed. Keep the best total and where it was.

```java
Scanner in = new Scanner(System.in);
int k = in.nextInt();
int rows = in.nextInt();
int cols = in.nextInt();
int[][] grid = new int[rows][cols];
for (int r = 0; r < rows; r++)
  for (int c = 0; c < cols; c++)
    grid[r][c] = in.nextInt();

int best = -1, bestRow = 0, bestCol = 0;
for (int r = 0; r + k <= rows; r++) {
  for (int c = 0; c + k <= cols; c++) {
    int sum = 0;
    boolean blocked = false;
    for (int i = 0; i < k && !blocked; i++) {
      for (int j = 0; j < k; j++) {
        if (grid[r + i][c + j] == -1) {
          blocked = true;
          break;
        }
        sum += grid[r + i][c + j];
      }
    }
    if (!blocked && sum > best) {
      best = sum;
      bestRow = r + 1;
      bestCol = c + 1;
    }
  }
}
System.out.println(best + " " + bestRow + " " + bestCol);
```

`break` only leaves the **inner** loop, so the outer loop also checks `!blocked` to stop early. Scanning corners row by row, and replacing the best only on a strictly larger sum, gives the tie-break for free. This is **O(rows × cols × K²)**. With much bigger grids you would want a 2D running-total table, which finds any square's sum in constant time.
