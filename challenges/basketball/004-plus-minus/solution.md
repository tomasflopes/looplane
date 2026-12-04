# Two arrays indexed by player number

Players are numbered 1 to 12, so an array of size 13 can hold anything about them: one for "is on the court" and one for the running plus-minus. A substitution flips two entries of the first array. A basket loops over all 12 players and updates the ones on the court.

```java
Scanner in = new Scanner(System.in);
boolean[] on = new boolean[13];
int[] score = new int[13];
for (int i = 0; i < 5; i++) on[in.nextInt()] = true;
int n = in.nextInt();
for (int e = 0; e < n; e++) {
  String kind = in.next();
  if (kind.equals("SUB")) {
    int playerIn = in.nextInt(), playerOut = in.nextInt();
    on[playerIn] = true;
    on[playerOut] = false;
  } else {
    int points = in.nextInt();
    int change = kind.equals("H") ? points : -points;
    for (int p = 1; p <= 12; p++) if (on[p]) score[p] += change;
  }
}
int best = 1, worst = 1;
for (int p = 2; p <= 12; p++) {
  if (score[p] > score[best]) best = p;
  if (score[p] < score[worst]) worst = p;
}
System.out.println(best + " " + score[best] + " " + worst + " " + score[worst]);
```

Using a strict `>` and `<` keeps the lower player number on a tie, because players are checked in order. Starting the search from player 1 makes sure players who never played are included. **O(n)** time, with 12 steps per basket.
