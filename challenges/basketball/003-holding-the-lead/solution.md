# Turn the clock into elapsed time

A countdown clock is awkward to subtract, so convert every basket into **seconds since the start of the game**. Quarter `q` ends at `q × 720` seconds, and the clock shows how much of it is left:

```text
elapsed = q × 720 − (minutes × 60 + seconds)
```

Then keep the score and the time of the previous basket. Before applying a basket, the score has been the same since the previous one, so if the home team was ahead, add the gap. After the last basket, add the time until the final buzzer, 2,880 seconds.

For lead changes, remember the **last team that led**, and ignore ties.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int home = 0, away = 0, since = 0, led = 0, changes = 0;
char lastLeader = ' ';
for (int i = 0; i < n; i++) {
  int q = in.nextInt();
  String[] clock = in.next().split(":");
  char team = in.next().charAt(0);
  int points = in.nextInt();
  int t = q * 720 - (Integer.parseInt(clock[0]) * 60 + Integer.parseInt(clock[1]));

  if (home > away) led += t - since;
  since = t;
  if (team == 'H') home += points; else away += points;

  char leader = home > away ? 'H' : away > home ? 'A' : ' ';
  if (leader != ' ' && leader != lastLeader) {
    if (lastLeader != ' ') changes++;
    lastLeader = leader;
  }
}
if (home > away) led += 2880 - since;
System.out.println(led + " " + changes);
```

Forgetting the stretch after the last basket is the most common bug. **O(n)** time.
