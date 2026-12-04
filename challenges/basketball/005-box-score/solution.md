# Row passes, a column pass, and averages without decimals

**Rows** give you the averages and the streaks. For each player, add up their points and count the games played, skipping `-1`. In the same loop keep a running streak: add 1 on a game of 20 or more, reset to 0 on a game below 20, and do nothing on `-1`.

To compare averages exactly, don't divide. `a / b > c / d` is the same as `a × d > c × b` when the game counts are positive, so cross-multiply. That also avoids rounding ties into wins.

**Columns** give you the best game: add up each column, skipping `-1`.

```java
Scanner in = new Scanner(System.in);
int minGames = in.nextInt();
int P = in.nextInt(), G = in.nextInt();
int[][] grid = new int[P][G];
for (int p = 0; p < P; p++)
  for (int g = 0; g < G; g++) grid[p][g] = in.nextInt();

int bestPlayer = 0;
long bestTotal = 0, bestPlayed = 0;
int streak = 0;
for (int p = 0; p < P; p++) {
  long total = 0, played = 0;
  int run = 0;
  for (int g = 0; g < G; g++) {
    int points = grid[p][g];
    if (points < 0) continue;
    total += points;
    played++;
    run = points >= 20 ? run + 1 : 0;
    streak = Math.max(streak, run);
  }
  if (played >= minGames
      && (bestPlayer == 0 || total * bestPlayed > bestTotal * played)) {
    bestPlayer = p + 1;
    bestTotal = total;
    bestPlayed = played;
  }
}

int bestGame = 0, bestGameTotal = -1;
for (int g = 0; g < G; g++) {
  int total = 0;
  for (int p = 0; p < P; p++) if (grid[p][g] > 0) total += grid[p][g];
  if (total > bestGameTotal) {
    bestGame = g + 1;
    bestGameTotal = total;
  }
}
System.out.println(bestPlayer + " " + bestGame + " " + streak);
```

The `continue` on `-1` does double duty: it keeps missed games out of the average and leaves the streak untouched. **O(P × G)** time.
