# Look around each cell in two different ways

## The idea

For every bright cell (value at least `T`), two separate questions are asked.

**Hot spot?** It must be strictly brighter than all of its up to 8 neighbours. Start by assuming it is a hot spot, then look at the 3 × 3 block around it with two small loops, `dr` and `dc`, both from -1 to 1. Skip the case `dr == 0 && dc == 0`, which is the cell itself. If any neighbour inside the grid is greater than or **equal** to the cell, it is not a hot spot.

**Edge cell?** Look at the 4 direct neighbours only: up, down, left and right. If any neighbour inside the grid is **not** bright (below `T`), it is an edge cell. `break` after the first one, so the cell is counted once however many dim neighbours it has.

For both questions, cells outside the grid are simply ignored. A helper `inside(r, c)` keeps the bounds test in one place, so you never read outside the array.

## Tracing the example

Example 1 with `T = 5`. The grid is:

```text
5 2 3 3
1 7 1 8
0 2 6 7
```

| Bright cell      | Hot spot?                           | Edge cell?                                           |
| ---------------- | ----------------------------------- | ---------------------------------------------------- |
| 5 (row 1, col 1) | no, the 7 is diagonal and brighter  | yes, 2 on its right is dim                           |
| 7 (row 2, col 2) | yes, brighter than all 8 neighbours | yes, 2 above is dim                                  |
| 8 (row 2, col 4) | yes                                 | yes, 3 above is dim                                  |
| 6 (row 3, col 3) | no, the 7 is diagonal and brighter  | yes, 1 above is dim                                  |
| 7 (row 3, col 4) | no, the 8 is above                  | no, 8 and 6 are bright and the outside doesn't count |

That is 2 hot spots and 4 edge cells, so the answer is 2 × 4 = `8`.

## The code

```java
static int rows, cols;
static int[][] grid;

static boolean inside(int r, int c) {
  return r >= 0 && r < rows && c >= 0 && c < cols;
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int t = Integer.parseInt(in.nextLine());
  List<int[]> lines = new ArrayList<>();
  while (in.hasNextLine()) {
    lines.add(Arrays.stream(in.nextLine().split(" ")).mapToInt(Integer::parseInt).toArray());
  }
  grid = lines.toArray(new int[0][]);
  rows = grid.length;
  cols = grid[0].length;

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
  System.out.println(hot * edge);
}
```

Every line becomes one row of the grid. Once the lines run out, the size of the list is the number of rows and the length of a row is the number of columns.

## Worth knowing

The tie matters in the hot-spot test: a neighbour with the **same** value stops a cell from being a hot spot, so the comparison is `>=`. Dim cells are skipped at once with `continue`.

Every cell looks at a fixed number of neighbours, so the work is **O(rows × cols)**.
