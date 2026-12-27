# Try every square, and reject the blocked ones

## The idea

The grid is small enough to try every possible square. A square is named by its top-left corner `(r, c)`. It fits inside the grid when `r + K <= rows` and `c + K <= cols`, which gives the two outer loops.

For one corner, add up the `K × K` cells. If you meet a `-1`, the square contains roadworks, so mark it as blocked and stop adding. A blocked square can never win.

Keep the best total found so far with its corner. Replace it only when a square is **strictly** better. Because you go through corners row by row, left to right, the first square to reach the best total is the one with the smallest row and then the smallest column, so the tie-break comes for free.

`best` starts at `-1`. Every allowed square has a total of 0 or more, so the first allowed square will always beat it.

## Tracing the example

Example 1 with `K = 2` on a 3 × 4 grid. The rows are `1 5 2 0`, `3 9 -1 4` and `2 2 8 5`.

| Top-left (row, col) | Cells    | Result  |
| ------------------- | -------- | ------- |
| (1, 1)              | 1 5 3 9  | 18      |
| (1, 2)              | 5 2 9 -1 | blocked |
| (1, 3)              | 2 0 -1 4 | blocked |
| (2, 1)              | 3 9 2 2  | 16      |
| (2, 2)              | 9 -1 2 8 | blocked |
| (2, 3)              | -1 4 8 5 | blocked |

The best is 18 at (1, 1), so the answer is 18 × (100 × 1 + 1) = `1818`.

## The code

```java
Scanner in = new Scanner(System.in);
int k = Integer.parseInt(in.nextLine());
List<int[]> lines = new ArrayList<>();
while (in.hasNextLine()) {
  lines.add(Arrays.stream(in.nextLine().split(" ")).mapToInt(Integer::parseInt).toArray());
}
int[][] grid = lines.toArray(new int[0][]);
int rows = grid.length, cols = grid[0].length;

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
System.out.println(best * (100 * bestRow + bestCol));
```

Every line becomes one row of the grid. Once the lines run out, the size of the list is the number of rows and the length of a row is the number of columns.

## Worth knowing

The `break` only leaves the inner loop. That is why the outer loop also checks `!blocked`: without it the program would keep adding rows of a square it has already thrown away.

The cost is **O(rows × cols × K²)**, which is fine for the grid sizes here.
