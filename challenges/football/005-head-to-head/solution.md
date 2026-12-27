# Visit each match once

## The idea

The grid has every match twice: team `i`'s goals against `j` are in row `i`, column `j`, and team `j`'s goals against `i` are in row `j`, column `i`. If you loop over all pairs, every match is counted twice and every total is doubled.

Avoid that by looping over pairs with `j > i`. For each pair, read both scores, `a = g[i][j]` and `b = g[j][i]`, and update both teams:

- goals scored and conceded,
- 3 points for the winner, or 1 point each and one more draw for each team if `a == b`.

Keep four arrays indexed by team: points, scored, conceded and draws.

Then choose the champion in one pass over the teams. Start with team 1 as the best. A team replaces the best only if it is **strictly** better: more points, or the same points and a better goal difference, or both the same and more goals scored. A complete tie never replaces, so the lower team number stays.

## Tracing the example

Example 2:

```text
0 2 1
2 0 0
1 3 0
```

| Pair    | Scores  | Result      |
| ------- | ------- | ----------- |
| 1 and 2 | 2 and 2 | draw        |
| 1 and 3 | 1 and 1 | draw        |
| 2 and 3 | 0 and 3 | team 3 wins |

Team 1 has 2 points, team 2 has 1 and team 3 has 3 + 1 = 4. Team 3 is champion with 4 points and one draw. The answer is 10000 × 3 + 100 × 4 + 1 = `30401`.

## The code

```java
Scanner in = new Scanner(System.in);
List<int[]> lines = new ArrayList<>();
while (in.hasNextLine()) {
  lines.add(Arrays.stream(in.nextLine().split(" ")).mapToInt(Integer::parseInt).toArray());
}
int[][] g = lines.toArray(new int[0][]);
int n = g.length;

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
System.out.println(10000 * (best + 1) + 100 * points[best] + draws[best]);
```

Every line becomes one row of the grid. Once the lines run out, the size of the list is the number of teams.

## Worth knowing

The diagonal of the grid is always 0 and is never used, because `j` starts at `i + 1`.

The work is one step per pair of teams: **O(n²)**.
