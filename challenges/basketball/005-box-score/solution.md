# Row sums and column sums

A player's season total is the sum of their **row**. A game's team total is the sum of its **column**. Work out both kinds of total in a single pass over the grid with two arrays, then find the position of the largest value in each.

```java
Scanner in = new Scanner(System.in);
int players = in.nextInt();
int games = in.nextInt();
int[] playerTotal = new int[players];
int[] gameTotal = new int[games];
for (int p = 0; p < players; p++) {
  for (int g = 0; g < games; g++) {
    int points = in.nextInt();
    playerTotal[p] += points;
    gameTotal[g] += points;
  }
}

int topPlayer = 0;
for (int p = 1; p < players; p++)
  if (playerTotal[p] > playerTotal[topPlayer]) topPlayer = p;
int topGame = 0;
for (int g = 1; g < games; g++)
  if (gameTotal[g] > gameTotal[topGame]) topGame = g;

System.out.println((topPlayer + 1) + " " + (topGame + 1));
```

Every value adds to one row total and one column total, so you do not even need to keep the grid in memory. **O(players × games)** time.
