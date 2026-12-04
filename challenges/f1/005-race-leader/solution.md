# Running totals down the columns

Go through the laps one column at a time. Keep a running total for every driver, and after adding each driver's time for this lap, find the smallest total. Compare the leader with the previous lap's leader to count changes, and count laps led per driver in another array.

```java
Scanner in = new Scanner(System.in);
int drivers = in.nextInt();
int laps = in.nextInt();
int[][] grid = new int[drivers][laps];
for (int d = 0; d < drivers; d++)
  for (int l = 0; l < laps; l++)
    grid[d][l] = in.nextInt();

long[] total = new long[drivers];
int[] led = new int[drivers];
int previous = -1, changes = 0;
for (int l = 0; l < laps; l++) {
  int leader = 0;
  for (int d = 0; d < drivers; d++) {
    total[d] += grid[d][l];
    if (total[d] < total[leader]) leader = d;
  }
  if (previous != -1 && leader != previous) changes++;
  previous = leader;
  led[leader]++;
}

int most = 0;
for (int d = 1; d < drivers; d++) {
  if (led[d] > led[most]) most = d;
}
System.out.println(changes + " " + (most + 1));
```

There is a subtle point in the inner loop. `total[leader]` must already include this lap when it is compared. Because driver 0 is updated before anyone is compared with it, and every other driver is updated just before its own comparison, that holds. Starting `previous` at `-1` keeps lap 1 from counting as a change. **O(drivers × laps)** time.
