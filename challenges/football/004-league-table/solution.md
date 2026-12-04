# A map of table rows

Each team needs two numbers, points and goal difference, so store a small array per team in a `Map`. Every match updates **both** teams: the home team sees the score as it is, and the away team sees it the other way round.

```java
static Map<String, int[]> table = new HashMap<>();   // {points, goalDifference}

static void record(String team, int scored, int conceded) {
  int[] row = table.computeIfAbsent(team, t -> new int[2]);
  if (scored > conceded) row[0] += 3;
  else if (scored == conceded) row[0] += 1;
  row[1] += scored - conceded;
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int n = in.nextInt();
  for (int i = 0; i < n; i++) {
    String home = in.next();
    String[] score = in.next().split("-");
    String away = in.next();
    int h = Integer.parseInt(score[0]);
    int a = Integer.parseInt(score[1]);
    record(home, h, a);
    record(away, a, h);
  }

  String best = null;
  for (String team : table.keySet()) {
    if (best == null || better(team, best)) best = team;
  }
  System.out.println(best);
}

static boolean better(String x, String y) {
  int[] a = table.get(x), b = table.get(y);
  if (a[0] != b[0]) return a[0] > b[0];
  if (a[1] != b[1]) return a[1] > b[1];
  return x.compareTo(y) < 0;
}
```

The `better` method applies the tie-break rules one after the other: it only looks at the next rule when the current one is level. **O(n)** time to build the table.
