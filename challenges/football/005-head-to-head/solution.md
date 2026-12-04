# Visit each match once

Each match appears twice in the grid, once from each side. Loop over the pairs with `j > i` so every match is counted exactly once, and read both scores from the two mirrored cells. Keep four arrays indexed by team: points, goals scored, goals conceded and draws.

Then pick the champion with one pass. A team replaces the current best only if it is **strictly** better by the rules, which keeps the lower number on a full tie.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int[][] g = new int[n][n];
for (int i = 0; i < n; i++)
  for (int j = 0; j < n; j++) g[i][j] = in.nextInt();

int[] points = new int[n], scored = new int[n], conceded = new int[n], draws = new int[n];
for (int i = 0; i < n; i++)
  for (int j = i + 1; j < n; j++) {
    int a = g[i][j], b = g[j][i];
    scored[i] += a; conceded[i] += b;
    scored[j] += b; conceded[j] += a;
    if (a > b) points[i] += 3;
    else if (b > a) points[j] += 3;
    else { points[i]++; points[j]++; draws[i]++; draws[j]++; }
  }

int best = 0;
for (int t = 1; t < n; t++) {
  int diff = (scored[t] - conceded[t]) - (scored[best] - conceded[best]);
  if (points[t] > points[best]
      || (points[t] == points[best]
          && (diff > 0 || (diff == 0 && scored[t] > scored[best])))) {
    best = t;
  }
}
System.out.println((best + 1) + " " + points[best] + " " + draws[best]);
```

Looping over all `i` and `j` would count every match twice and double every total. **O(n²)** time.
