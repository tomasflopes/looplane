# Walk on a grid

Think of the score as a point on a grid: `h` home goals and `a` away goals. Each goal moves one step: right for a home goal, down for an away goal. An order of goals is a **path** from 0–0 to the final score. "Never behind" means the path never enters a cell where `a > h`.

To reach `h`–`a`, the last goal was either a home goal from `(h − 1)`–`a`, or an away goal from `h`–`(a − 1)`. So:

```text
ways[h][a] = ways[h − 1][a] + ways[h][a − 1]
```

with `ways[0][0] = 1` and `ways[h][a] = 0` whenever `a > h`. Fill a 31 × 31 grid once, then every match is a lookup.

```java
long[][] ways = new long[31][31];
for (int h = 0; h <= 30; h++)
  for (int a = 0; a <= h; a++) {
    if (h == 0 && a == 0) ways[h][a] = 1;
    else ways[h][a] = (h > 0 ? ways[h - 1][a] : 0) + (a > 0 ? ways[h][a - 1] : 0);
  }

Scanner in = new Scanner(System.in);
int n = in.nextInt();
int best = 0;
long bestWays = -1;
for (int i = 1; i <= n; i++) {
  String[] score = in.next().split("-");
  long w = ways[Integer.parseInt(score[0])][Integer.parseInt(score[1])];
  if (w > bestWays) {
    best = i;
    bestWays = w;
  }
}
System.out.println(best + " " + bestWays);
```

Cells with `a > h` are never filled, so they stay 0, which is the rule. Listing orders takes up to **2⁶⁰** steps. The grid takes **31 × 31**, and the biggest count, about 3.8 × 10¹⁵, still fits in a `long`.
