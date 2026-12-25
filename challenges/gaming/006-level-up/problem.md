# Level Up

In a [role-playing game](https://en.wikipedia.org/wiki/Role-playing_video_game), going from level `k - 1` to level `k` costs `a × k + b` [experience points](https://en.wikipedia.org/wiki/Experience_point). So level 1 costs `a + b`, level 2 costs `2a + b`, level 3 costs `3a + b`, and each level is more expensive than the last. Everyone starts at level 0.

A player's level is the highest level whose total cost they have paid. For example, with `a = 2` and `b = 3` the costs are 5, 7, 9, 11, 13, ..., so the totals needed are 5, 12, 21, 32, 45, ... A player with 20 experience points has paid for levels 1 and 2 (12 points) but not for level 3 (21 points), so they are at level 2.

The game has many players, some with enormous totals of up to 10¹⁸ experience points, so use [64-bit integers](https://en.wikipedia.org/wiki/Integer_%28computer_science%29) (a [`long` in Java](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html)). Work out every player's level, then report the sum of all the levels and the highest level.

## Input

The first line has `a` and `b`, where `a` is between 1 and 4 and `b` is between 0 and 100. The second line says how many players there are and the third line has each player's experience points, each at most 10¹⁸.

## Output

Two numbers separated by a space: the sum of the levels, then the highest level.

## Example 1

```text
2 3
3
20 21 4
```

With the totals 5, 12, 21, 32, ... the three players are at level 2 (20 points), level 3 (exactly 21 points) and level 0 (4 points is not even enough for level 1). The sum is 5 and the highest is 3. The answer is `5 3`.

## Example 2

```text
1 0
2
100 1
```

With `a = 1` and `b = 0` the costs are 1, 2, 3, 4, ..., so the totals are 1, 3, 6, 10, 15, ..., 91 (level 13) and 105 (level 14). A player with 100 points is at level 13 and a player with 1 point is at level 1. The sum is 14 and the highest is 13. The answer is `14 13`.
