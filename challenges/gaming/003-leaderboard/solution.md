# Two arrays with the same positions

## The idea

Keep two arrays side by side: `names`, the different players seen so far, and `totals`, their points. Both use the same position, so `totals[i]` belongs to `names[i]`.

For each round, look for the player's name in `names` with a small loop. If it is there, add the points to that position. If not, add a new entry at the end. The number of different players is small, so a plain search is fast enough.

After the log, find the highest total with one pass over `totals`, and multiply it by the number of players.

## Tracing the example

Example 1:

| Round      | names            | totals     |
| ---------- | ---------------- | ---------- |
| `Ana 50`   | Ana              | 50         |
| `Bruno 70` | Ana, Bruno       | 50, 70     |
| `Ana 30`   | Ana, Bruno       | 80, 70     |
| `Cleo 80`  | Ana, Bruno, Cleo | 80, 70, 80 |
| `Bruno 20` | Ana, Bruno, Cleo | 80, 90, 80 |

The highest total is Bruno's 90 and there are 3 players. The answer is 90 × 3 = `270`.

## The code

```java
Scanner in = new Scanner(System.in);
String[] log = in.tokens().toArray(String[]::new);
int n = log.length / 2;      // a name and a number on every line
String[] names = new String[n];
int[] totals = new int[n];
int players = 0;
for (int i = 0; i < n; i++) {
  String name = log[2 * i];
  int points = Integer.parseInt(log[2 * i + 1]);
  int found = -1;
  for (int p = 0; p < players; p++) {
    if (names[p].equals(name)) found = p;
  }
  if (found == -1) {
    names[players] = name;
    found = players++;
  }
  totals[found] += points;
}

int best = 0;
for (int p = 0; p < players; p++) best = Math.max(best, totals[p]);
System.out.println(best * players);
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many lines there were.

## Worth knowing

Comparing two `String`s needs `equals`, never `==`. The arrays are as long as the number of rounds, which is the most players there could possibly be.

The search for a name costs one loop over the players, so the whole log is **O(rounds × players)**, which is small here.
