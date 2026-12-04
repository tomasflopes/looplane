# The upper triangle

Every match is stored in two mirrored cells: `goals[i][j]` and `goals[j][i]`. If you look at every cell, you count each match twice. Instead, only look at pairs where `j > i`, which is the part of the grid **above the diagonal**, and read the mirrored cell to get the other team's goals.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int[][] goals = new int[n][n];
for (int i = 0; i < n; i++)
  for (int j = 0; j < n; j++)
    goals[i][j] = in.nextInt();

int[] points = new int[n];
for (int i = 0; i < n; i++) {
  for (int j = i + 1; j < n; j++) {
    if (goals[i][j] > goals[j][i]) {
      points[i] += 3;
    } else if (goals[i][j] < goals[j][i]) {
      points[j] += 3;
    } else {
      points[i] += 1;
      points[j] += 1;
    }
  }
}

int best = 0;
for (int t = 1; t < n; t++) {
  if (points[t] > points[best]) best = t;
}
System.out.println(best + 1);
```

Starting the inner loop at `j = i + 1` is what skips the diagonal and the mirrored half. There are **N × (N − 1) / 2** matches, so the work is **O(N²)**.
