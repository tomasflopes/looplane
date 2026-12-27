# Fill a table of best arrivals

## The idea

Try the question room by room: what is the most treasure you can have collected **when you arrive at this room**? Call that `best[r][c]`, with `-1` meaning "can't be reached".

You can only come into a room from above or from the left, so the best arrival at `(r, c)` uses whichever of those two neighbours is better:

```text
best[r][c] = max(best[r-1][c], best[r][c-1]) + treasure[r][c]
```

Fill the table row by row, left to right. By the time you reach a room, both of its neighbours are already done.

Three details:

- A wall stays at `-1`.
- The start room is `best[0][0] = treasure[0][0]`.
- A neighbour that is `-1` can't be used. If both neighbours are `-1`, or off the grid, the room can't be reached and stays `-1`.

The answer is the table's value at the bottom-right room.

## Tracing the example

Example 3 has rows `1 2 3` and `4 5 6`.

| Room  | Arrive from               | Best        |
| ----- | ------------------------- | ----------- |
| (1,1) | start                     | 1           |
| (1,2) | left, 1                   | 1 + 2 = 3   |
| (1,3) | left, 3                   | 3 + 3 = 6   |
| (2,1) | above, 1                  | 1 + 4 = 5   |
| (2,2) | above 3 or left 5, so 5   | 5 + 5 = 10  |
| (2,3) | above 6 or left 10, so 10 | 10 + 6 = 16 |

The bottom-right room holds 16, so the answer is `16`.

In example 2 the rooms right of and below the start are walls, so the bottom-right room has no neighbour that can be reached and stays `-1`.

## The code

```java
Scanner in = new Scanner(System.in);
List<int[]> lines = new ArrayList<>();
while (in.hasNextLine()) {
  lines.add(Arrays.stream(in.nextLine().split(" ")).mapToInt(Integer::parseInt).toArray());
}
int[][] treasure = lines.toArray(new int[0][]);
int rows = treasure.length, cols = treasure[0].length;

int[][] best = new int[rows][cols];
for (int r = 0; r < rows; r++) {
  for (int c = 0; c < cols; c++) {
    best[r][c] = -1;
    if (treasure[r][c] < 0) continue;            // a wall
    if (r == 0 && c == 0) {
      best[r][c] = treasure[r][c];
      continue;
    }
    int above = r > 0 ? best[r - 1][c] : -1;
    int left = c > 0 ? best[r][c - 1] : -1;
    int from = Math.max(above, left);
    if (from >= 0) best[r][c] = from + treasure[r][c];
  }
}
System.out.println(best[rows - 1][cols - 1]);
```

Every line becomes one row of the grid. Once the lines run out, the size of the list is the number of rows and the length of a row is the number of columns.

## Worth knowing

Treasure can be 0, so "reached with 0 treasure" and "can't be reached" are different cases. That is why unreachable rooms use `-1` and the test is `from >= 0`.

Every room is filled once from two neighbours, so the work is **O(rows × cols)**. Trying every possible path would grow exponentially with the size of the grid.
