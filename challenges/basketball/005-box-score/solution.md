# Row passes, a column pass, and averages without decimals

## The idea

The three answers need the grid in two different directions.

**Rows (one player each)** give the average and the streak. For each player, go through their games and skip every `-1` with `continue`. That one `continue` does two jobs: a missed game doesn't count as a game played, and it leaves the streak alone, which is the rule. For the other games, add the points to `total`, add 1 to `played`, and update the streak: `run = points >= 20 ? run + 1 : 0`. Keep the longest streak over all players.

**Comparing averages.** Dividing gives decimals, which can round the wrong way. Compare fractions by cross-multiplying instead: `total / played > bestTotal / bestPlayed` is the same as `total * bestPlayed > bestTotal * played`, because the game counts are positive. Only players with `played >= M` can be the best, and a strictly larger fraction is needed to replace the best, so ties keep the lower player number.

**Columns (one game each)** give the best game. For each game, add up the points of all players, ignoring `-1`. The first game with the largest total wins ties.

## Tracing the example

Example 1 with `M = 3`:

| Player | Played | Points                 | Qualifies? | Longest streak                 |
| ------ | ------ | ---------------------- | ---------- | ------------------------------ |
| 1      | 3      | 20 + 22 + 25 = 67      | yes        | 3 (the missed game is skipped) |
| 2      | 1      | 40                     | no         |                                |
| 3      | 4      | 10 + 12 + 30 + 21 = 73 | yes        | 2                              |

Between players 1 and 3: `67 * 4 = 268` is bigger than `73 * 3 = 219`, so player 1 has the better average (22.33 against 18.25).

The game totals are 30, 52, 52 and 46. Games 2 and 3 tie, so game 2. The longest streak is 3.

The answer is 1 × 2 × 3 = `6`.

## The code

```java
Scanner in = new Scanner(System.in);
int minGames = Integer.parseInt(in.nextLine());
List<int[]> lines = new ArrayList<>();
while (in.hasNextLine()) {
  lines.add(Arrays.stream(in.nextLine().split(" ")).mapToInt(Integer::parseInt).toArray());
}
int[][] grid = lines.toArray(new int[0][]);
int P = grid.length, G = grid[0].length;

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
System.out.println(bestPlayer * bestGame * streak);
```

Every line becomes one row of the grid. Once the lines run out, the size of the list is the number of rows and the length of a row is the number of columns.

## Worth knowing

Player 2 shows why `M` exists: one game of 40 points is a higher average than anyone, but it is not enough games to count.

Every cell is visited a fixed number of times, so the work is **O(P × G)**.
