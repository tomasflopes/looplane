# Running totals, one lap at a time

## The idea

The grid has drivers in rows and laps in columns, but the race is read lap by lap. So walk across the columns. For each lap:

1. Add each driver's lap time to their running total.
2. Find the driver with the smallest total. That is the leader after this lap.
3. If the leader differs from the previous lap's leader, count a lead change.
4. Add 1 to the "laps led" counter of the leader.

When two totals are equal, the lower driver number must win. Scanning the drivers from number 1 upwards and replacing the leader only when a total is **strictly** smaller gives that for free, because the first driver reaching a given total keeps the lead.

At the end, find the driver with the largest "laps led" counter, again scanning from the start and replacing only on a strictly larger value.

## Tracing the example

Example 2 has three drivers and three laps.

| After lap | Totals (1, 2, 3)       | Leader | Change?        |
| --------- | ---------------------- | ------ | -------------- |
| 1         | 80000, 81000, 79500    | 3      | no, race start |
| 2         | 160000, 160000, 160500 | 1      | yes, 3 to 1    |
| 3         | 240000, 240500, 240500 | 1      | no             |

Driver 1 and driver 2 tie on 160000 after lap 2, and driver 1 wins the tie. Laps led are 1 for driver 3 and 2 for driver 1. The answer is 100 × 1 + 1 = `101`.

## The code

```java
Scanner in = new Scanner(System.in);
List<int[]> lines = new ArrayList<>();
while (in.hasNextLine()) {
  lines.add(Arrays.stream(in.nextLine().split(" ")).mapToInt(Integer::parseInt).toArray());
}
int[][] grid = lines.toArray(new int[0][]);
int drivers = grid.length, laps = grid[0].length;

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
System.out.println(100 * changes + most + 1);
```

Every line becomes one row of the grid. Once the lines run out, the size of the list is the number of rows and the length of a row is the number of columns.

## Worth knowing

`previous` starts at `-1` so lap 1 is never counted as a change. The inner loop compares against `total[leader]`, which must already include this lap. It does, because drivers are updated in order and each driver is compared right after being updated, while the current leader was updated earlier in the same loop.

The work is **O(drivers × laps)**, one step for every cell of the grid.
