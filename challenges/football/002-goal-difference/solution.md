# Flip the score when your club plays away

## The idea

Each result looks like `H2-1` or `A0-3`. The first letter tells you where your club played. The rest is the scoreboard, home goals first.

So for each result:

1. Take the first character to see if the club was at home (`H`) or away (`A`).
2. Take the rest with `substring(1)` and cut it at the hyphen with `split("-")`. The two pieces are the home team's goals and the away team's goals.
3. If your club was at home, it scored the first number and conceded the second. If it was away, it is the other way round.

Then both answers are plain sums: add `scored - conceded` to the goal difference, and when the club was away, add `scored` to the away goals.

## Tracing the example

Example 1:

| Result | Club was | Home goals | Away goals | Scored | Conceded |
| ------ | -------- | ---------- | ---------- | ------ | -------- |
| H2-1   | home     | 2          | 1          | 2      | 1        |
| A0-3   | away     | 0          | 3          | 3      | 0        |
| H1-1   | home     | 1          | 1          | 1      | 1        |
| A2-0   | away     | 2          | 0          | 0      | 2        |
| H0-2   | home     | 0          | 2          | 0      | 2        |

The club scored 6 and conceded 6, so the goal difference is 0. Its away goals are 3 + 0 = 3. The answer is 1000 × 3 + 0 = `3000`.

## The code

```java
Scanner in = new Scanner(System.in);
int difference = 0, awayGoals = 0;
while (in.hasNext()) {
  String match = in.next();
  boolean atHome = match.charAt(0) == 'H';
  String[] score = match.substring(1).split("-");
  int home = Integer.parseInt(score[0]);
  int away = Integer.parseInt(score[1]);
  int scored = atHome ? home : away;
  int conceded = atHome ? away : home;
  difference += scored - conceded;
  if (!atHome) awayGoals += scored;
}
System.out.println(1000 * awayGoals + difference);
```

`hasNext()` is true while there is something left to read, so the loop stops by itself at the end of the input.

## Worth knowing

The result to be careful with is `A2-0`. It looks like a 2-0 win, but the club was the away team, so it scored 0 and lost.

Each result takes a fixed amount of work, so the total is **O(n)**.
