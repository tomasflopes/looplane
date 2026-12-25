# Double-Doubles

A basketball [box score](https://en.wikipedia.org/wiki/Box_score) tracks five stats for each player in each game: **points**, [**rebounds**](https://en.wikipedia.org/wiki/Rebound_%28basketball%29), [**assists**](https://en.wikipedia.org/wiki/Assist_%28basketball%29), [**steals**](https://en.wikipedia.org/wiki/Steal_%28basketball%29) and [**blocks**](https://en.wikipedia.org/wiki/Block_%28basketball%29). Getting into double figures (10 or more) in one stat is good. Doing it in several stats in the same game is rare and gets its own name:

- A [**double-double**](https://en.wikipedia.org/wiki/Double-double) is a game with 10 or more in at least two of the five stats.
- A [**triple-double**](https://en.wikipedia.org/wiki/Double-double#Triple-double) is a game with 10 or more in at least three of them.

Any of the five stats can count, including steals and blocks. A triple-double also counts as a double-double. A game with four or five stats in double figures still counts once in each.

## Input

The first line says how many games there are. Each line after that is one game: points, rebounds, assists, steals and blocks.

## Output

Two numbers separated by a space: the number of double-doubles, then the number of triple-doubles.

## Example 1

```text
5
25 10 3 1 0
12 11 10 0 1
9 15 12 2 1
30 4 9 1 1
10 10 10 10 0
```

| Game | Stats of 10 or more | Double-double? | Triple-double? |
| ---- | ------------------- | -------------- | -------------- |
| 1    | 25, 10              | yes            | no             |
| 2    | 12, 11, 10          | yes            | yes            |
| 3    | 15, 12              | yes            | no             |
| 4    | 30                  | no             | no             |
| 5    | 10, 10, 10, 10      | yes            | yes            |

The answer is `4 2`.

## Example 2

```text
5
10 10 0 0 0
9 10 10 0 0
0 0 0 10 10
10 10 10 10 10
9 9 9 9 9
```

Games 1 to 4 are double-doubles. Game 2 still is one even though the points are 9 and game 3 counts with just steals and blocks. Only game 4 is a triple-double. Game 5 has no stat that reaches 10. The answer is `4 1`.
