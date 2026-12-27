# Two arrays indexed by player number

## The idea

Players are numbered 1 to 12, so an array of size 13 can hold information about each player, with index 0 unused. Use two of them:

- `on[p]` is `true` while player `p` is on the court. The five starters start as `true`.
- `score[p]` is the running plus-minus of player `p`.

Then go through the events:

- `SUB a b`: set `on[a] = true` and `on[b] = false`. A substitution only changes who is on the court.
- `H x` or `A x`: a home basket adds `x` to every player on the court and an away basket subtracts `x`. Loop over players 1 to 12 and update the ones with `on[p]`.

At the end, go through the players once more and add up `p * score[p]`. Players who never took the court have a score of 0, so they add nothing.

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

Each score times its player number gives 1 + 0 + 6 + 8 + 10 + 18. The answer is `43`.

## The code

```java
Scanner in = new Scanner(System.in);
boolean[] on = new boolean[13];
int[] score = new int[13];
for (int p = 1; p <= 5; p++) on[p] = true;
while (in.hasNext()) {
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
int total = 0;
for (int p = 1; p <= 12; p++) total += p * score[p];
System.out.println(total);
```

`hasNext()` is true while there is something left to read, so the loop stops by itself at the end of the input.

## Worth knowing

Each basket costs 12 steps, a fixed amount, so the total is **O(n)**.
