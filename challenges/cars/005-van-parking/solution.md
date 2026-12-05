# A grid that changes while you read the vans

## The idea

This is a simulation on a grid. The grid is not fixed: every van that parks fills in some cells, and the next van sees the new grid.

For each van of size `size`, look through the floors from the lowest. On each floor walk along the spaces from left to right and keep `run`, the number of free spaces in a row ending at the current space. A free space makes `run` one bigger, and a taken space sets it back to 0.

The first time `run` reaches `size`, you have found the earliest place on that floor where the van fits. It occupies the spaces from `s - size + 1` to `s` (counting from 0). Set those cells to 1, remember the floor and the first space, and stop looking.

If you finish every floor without finding a place, the van is turned away, so add 1 to a counter.

Floors and spaces are numbered from 1 in the answer, but arrays start at 0. That is why the code prints `f + 1` and `s - size + 2`.

## Tracing the example

Example 1 with grids `0 0 1 0 0` (floor 1) and `0 0 0 0 1` (floor 2).

| Van | Size | Where it fits       | Grid afterwards           |
| --- | ---- | ------------------- | ------------------------- |
| 1   | 2    | floor 1, spaces 1-2 | `1 1 1 0 0` / `0 0 0 0 1` |
| 2   | 3    | floor 2, spaces 1-3 | `1 1 1 0 0` / `1 1 1 0 1` |
| 3   | 2    | floor 1, spaces 4-5 | `1 1 1 1 1` / `1 1 1 0 1` |
| 4   | 2    | nowhere             | turned away               |
| 5   | 1    | floor 2, space 4    | all full                  |

One van was turned away and the last parked van started on floor 2, space 4. The answer is `1 2 4`.

## The code

```java
Scanner in = new Scanner(System.in);
int floors = in.nextInt();
int spaces = in.nextInt();
int[][] grid = new int[floors][spaces];
for (int f = 0; f < floors; f++)
  for (int s = 0; s < spaces; s++)
    grid[f][s] = in.nextInt();

int vans = in.nextInt();
int turnedAway = 0, lastFloor = 0, lastSpace = 0;
for (int v = 0; v < vans; v++) {
  int size = in.nextInt();
  boolean placed = false;
  for (int f = 0; f < floors && !placed; f++) {
    int run = 0;
    for (int s = 0; s < spaces; s++) {
      run = grid[f][s] == 0 ? run + 1 : 0;
      if (run == size) {
        for (int k = s - size + 1; k <= s; k++) grid[f][k] = 1;
        lastFloor = f + 1;
        lastSpace = s - size + 2;
        placed = true;
        break;
      }
    }
  }
  if (!placed) turnedAway++;
}
System.out.println(turnedAway + " " + lastFloor + " " + lastSpace);
```

## Worth knowing

Because `run` is checked after every space, the van takes the first place where `size` free spaces end, which is also the lowest starting space. Without the `break` after parking you would keep scanning and park the same van twice.

Each van scans the garage once, so the cost is **O(vans × floors × spaces)**.
