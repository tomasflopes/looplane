# Far-Future Timetable

A city plans its bus lines far into the future. Each line has three numbers:

- `P`: a bus leaves **every `P` minutes**.
- `S`: the **first** bus leaves at minute `S`.
- `E`: the line is **retired** after minute `E`. A bus leaving exactly at minute `E` still runs.

So a line leaves at minutes `S`, `S + P`, `S + 2P`, … as long as the minute is at most `E`.

For a minute `T` far in the future, find two things:

1. How many buses leave **at minute `T`** exactly.
2. How many buses leave **in total**, over all lines, from minute 0 up to and including minute `T`.

`T` and `E` can be as large as 10¹⁸.

Your input starts with `T`, then the number of lines, then one line per bus line with `P`, `S` and `E`. Submit the two numbers.

Example input:

```text
100
4
10 0 1000
7 2 50
3 1 500
25 5 1000
```

- Line 1 leaves at 0, 10, …, 100: 11 buses, one of them at minute 100.
- Line 2 leaves at 2, 9, …, 44 and is retired at 50: 7 buses.
- Line 3 leaves at 1, 4, …, 100: 34 buses, one of them at minute 100.
- Line 4 leaves at 5, 30, 55 and 80: 4 buses.

The answer is `2 56`.
