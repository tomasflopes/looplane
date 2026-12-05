# Two arrays indexed by player number

## The idea

Players are numbered 1 to 12, so an array of size 13 can hold information about each player, with index 0 unused. Use two of them:

- `on[p]` is `true` while player `p` is on the court. The five starters start as `true`.
- `score[p]` is the running plus-minus of player `p`.

Then go through the events:

- `SUB a b`: set `on[a] = true` and `on[b] = false`. A substitution only changes who is on the court.
- `H x` or `A x`: a home basket adds `x` to every player on the court and an away basket subtracts `x`. Loop over players 1 to 12 and update the ones with `on[p]`.

At the end, find the highest and lowest scores. Scan from player 1 upwards and replace the best only on a **strictly** larger score, and the worst only on a strictly smaller one. That keeps the lower player number on a tie.

Start both searches at player 1, not at a player who played. Players who never took the court have a score of 0, and they count too.

## Tracing the example

Example 1 with starters `1 2 3 4 5`:

| Event     | On the court | Effect              |
| --------- | ------------ | ------------------- |
| `H 2`     | 1 2 3 4 5    | +2 to 1 to 5        |
| `A 3`     | 1 2 3 4 5    | -3 to 1 to 5        |
| `SUB 6 1` | 2 3 4 5 6    |                     |
| `H 3`     | 2 3 4 5 6    | +3 to 2 to 6        |
| `A 2`     | 2 3 4 5 6    | -2 to 2 to 6        |
| `SUB 1 2` | 1 3 4 5 6    |                     |
| `H 2`     | 1 3 4 5 6    | +2 to 1, 3, 4, 5, 6 |

The scores end as: player 1 is +1, player 2 is 0, players 3 to 5 are +2, player 6 is +3 and players 7 to 12 are 0.

The best is player 6 with 3. The worst score is 0, shared by player 2 and players 7 to 12, and player 2 has the lowest number. The answer is `6 3 2 0`.

## The code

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

## Worth knowing

Each basket costs 12 steps, a fixed amount, so the total is **O(n)**.
