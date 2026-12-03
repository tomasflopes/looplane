# Walking a matrix by columns

Read the grid into a 2D array. Most loops go row by row, but here each lap is a **column**, so the outer loop runs over columns and the inner loop over rows. A second array counts how many laps each driver won.

```java
Scanner in = new Scanner(System.in);
int drivers = in.nextInt();
int laps = in.nextInt();
int[][] grid = new int[drivers][laps];
for (int d = 0; d < drivers; d++)
  for (int l = 0; l < laps; l++)
    grid[d][l] = in.nextInt();

int[] wins = new int[drivers];
for (int l = 0; l < laps; l++) {
  int leader = 0;
  for (int d = 1; d < drivers; d++) {
    if (grid[d][l] < grid[leader][l]) leader = d;
  }
  wins[leader]++;
}

int best = 0;
for (int d = 1; d < drivers; d++) {
  if (wins[d] > wins[best]) best = d;
}
System.out.println(best + 1);
```

Using `<` and never `<=` is what makes ties go to the lower driver number. Every cell is read once: **O(drivers × laps)** time.
