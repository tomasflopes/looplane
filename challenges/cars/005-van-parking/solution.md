# A grid that changes while you read the vans

## The idea

This is a simulation on a grid. The grid is not fixed: every van that parks fills in some cells, and the next van sees the new grid.

For each van of size `size`, look through the floors from the lowest. On each floor walk along the spaces from left to right and keep `run`, the number of free spaces in a row ending at the current space. A free space makes `run` one bigger, and a taken space sets it back to 0.

The first time `run` reaches `size`, you have found the earliest place on that floor where the van fits. It occupies the spaces from `s - size + 1` to `s` (counting from 0). Set those cells to 1, add the floor times the first space to the total, and stop looking.

If you finish every floor without finding a place, the van is turned away and adds nothing.

Floors and spaces are numbered from 1 in the answer, but arrays start at 0. That is why the code multiplies `f + 1` by `s - size + 2`.

## Tracing the example

Example 1 with grids `0 0 1 0 0` (floor 1) and `0 0 0 0 1` (floor 2).

| Van | Size | Where it fits       | Grid afterwards           |
| --- | ---- | ------------------- | ------------------------- |
| 1   | 2    | floor 1, spaces 1-2 | `1 1 1 0 0` / `0 0 0 0 1` |
| 2   | 3    | floor 2, spaces 1-3 | `1 1 1 0 0` / `1 1 1 0 1` |
| 3   | 2    | floor 1, spaces 4-5 | `1 1 1 1 1` / `1 1 1 0 1` |
| 4   | 2    | nowhere             | turned away               |
| 5   | 1    | floor 2, space 4    | all full                  |

Floor times first space gives 1 × 1, 2 × 1, 1 × 4 and 2 × 4. The answer is 1 + 2 + 4 + 8 = `15`.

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
int floors = grid.length, spaces = grid[0].length;

long total = 0;
while (in.hasNextInt()) {
  int size = in.nextInt();
  boolean placed = false;
  for (int f = 0; f < floors && !placed; f++) {
    int run = 0;
    for (int s = 0; s < spaces; s++) {
      run = grid[f][s] == 0 ? run + 1 : 0;
      if (run == size) {
        for (int k = s - size + 1; k <= s; k++) grid[f][k] = 1;
        total += (f + 1) * (s - size + 2);
        placed = true;
        break;
      }
    }
  }
}
System.out.println(total);
```

The loop reads rows until it meets the blank line, and what is left after that is the vans. `hasNextInt()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

Because `run` is checked after every space, the van takes the first place where `size` free spaces end, which is also the lowest starting space. Without the `break` after parking you would keep scanning and park the same van twice.

Each van scans the garage once, so the cost is **O(vans × floors × spaces)**.
