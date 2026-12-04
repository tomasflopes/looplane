# Remembering who scored last

To know whether a run continues, you need to know who scored the previous points. Keep that team and the points in the current run. When the same team scores again, add to the run. When the other team scores, start a new run with those points.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
String lastTeam = "";
int run = 0, best = 0;
for (int i = 0; i < n; i++) {
  String team = in.next();
  int points = in.nextInt();
  if (team.equals(lastTeam)) {
    run += points;
  } else {
    run = points;
    lastTeam = team;
  }
  best = Math.max(best, run);
}
System.out.println(best);
```

Starting `lastTeam` as an empty string means the very first event always starts a new run. **O(n)** time.
