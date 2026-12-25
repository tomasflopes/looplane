# Never Behind

A final score like 2-1 doesn't tell you how the match went. The three goals could have come in different **orders**. Writing `H` for a home goal and `A` for an away goal, a 2-1 home win could have gone:

```text
H H A
H A H
A H H
```

Home fans love matches where their team was **never behind**: at no point did the away team have more goals than the home team. Being level is fine. Of the three orders above, only `A H H` had the home team behind (0-1 after the first goal). So 2 orders count.

For each final score, count the goal orders in which the home team was never behind. If the away team won, there are none. A 0-0 draw has exactly one order: no goals at all.

## Input

The first line says how many matches there are. The second line has the final scores, written as `home-away`, separated by spaces. No team scored more than 30 goals.

## Output

Two numbers separated by a space: the number of the match with the most such orders and that count. Matches are numbered from 1. On a tie, pick the earliest match. The counts can be very big, so use a [`long`](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html).

## Example 1

```text
4
2-1 1-2 3-1 2-2
```

- 2-1: 2 orders, as shown above.
- 1-2: the away team won, so 0.
- 3-1: of the 4 possible orders, only `A H H H` has the home team behind, so 3.
- 2-2: `H H A A` and `H A H A`. Every other order puts the away team ahead at some point, so 2.

Match 3 has the most. The answer is `3 3`.

## Example 2

```text
4
0-0 3-3 3-0 1-3
```

- 0-0: 1 order.
- 3-3: there are 5 orders: `HHHAAA`, `HHAHAA`, `HHAAHA`, `HAHHAA` and `HAHAHA`.
- 3-0: only `HHH`, so 1.
- 1-3: 0.

The answer is `2 5`.
