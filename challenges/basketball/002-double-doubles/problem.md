# Double-Doubles

A box score tracks five stats for a player in each game: **points**, **rebounds**, **assists**, **steals** and **blocks**.

- A **double-double** is a game with **10 or more** in **at least two** of the five stats.
- A **triple-double** is a game with 10 or more in **at least three** of them.

A triple-double is also a double-double, so count it in both. Any two stats can make a double-double, including steals and blocks, and a game with four stats of 10 or more still counts once.

Your input starts with the number of games. Each line after that is one game: points, rebounds, assists, steals and blocks. Submit two numbers: the double-doubles, then the triple-doubles.

Example input:

```text
5
25 10 3 1 0
12 11 10 0 1
9 15 12 2 1
30 4 9 1 1
10 10 10 10 0
```

Games 1, 2, 3 and 5 are double-doubles. Games 2 and 5 are also triple-doubles. Game 4 has only one stat of 10 or more. The answer is `4 2`.
