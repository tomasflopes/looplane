# Two arrays with the same positions

## The idea

Keep two arrays side by side: `names`, the different players seen so far, and `totals`, their points. Both use the same position, so `totals[i]` belongs to `names[i]`.

For each round, look for the player's name in `names` with a small loop. If it is there, add the points to that position. If not, add a new entry at the end. The number of different players is small, so a plain search is fast enough.

After the log, pick the champion with one pass: a player replaces the current best when their total is **higher**, or when it is equal and their name comes **earlier** alphabetically. `String.compareTo` returns a negative number when the first name comes earlier.

## Tracing the example

Example 1:

| Round      | names            | totals     |
| ---------- | ---------------- | ---------- |
| `Ana 50`   | Ana              | 50         |
| `Bruno 70` | Ana, Bruno       | 50, 70     |
| `Ana 30`   | Ana, Bruno       | 80, 70     |
| `Cleo 80`  | Ana, Bruno, Cleo | 80, 70, 80 |
| `Bruno 20` | Ana, Bruno, Cleo | 80, 90, 80 |

Walking over the three players: Ana is the first best with 80. Bruno has 90, which is higher, so he becomes best. Cleo has 80, which is lower. The champion is Bruno with 90 points among 3 players.

## The code

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
String[] names = new String[n];
int[] totals = new int[n];
int players = 0;
for (int i = 0; i < n; i++) {
  String name = in.next();
  int points = in.nextInt();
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
for (int p = 1; p < players; p++) {
  if (totals[p] > totals[best]
      || (totals[p] == totals[best] && names[p].compareTo(names[best]) < 0)) {
    best = p;
  }
}
System.out.println(names[best] + " " + totals[best] + " " + players);
```

## Worth knowing

Comparing two `String`s needs `equals`, never `==`. The arrays are as long as the number of rounds, which is the most players there could possibly be.

The search for a name costs one loop over the players, so the whole log is **O(rounds × players)**, which is small here.
