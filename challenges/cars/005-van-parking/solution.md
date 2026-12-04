# A grid that changes as you go

For each van, scan the floors in order, counting free spaces in a row. The moment the run reaches the van's size, the van parks: mark those spaces as taken **in the grid**, so the next van sees them as full.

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

The run reaches `size` exactly when the **earliest** possible place on that floor ends, so the van always takes the lowest starting space. The first space is `s - size + 1` (counting from 0), which is `s - size + 2` counting from 1. Each van scans the garage at most once: **O(vans × floors × spaces)**.
