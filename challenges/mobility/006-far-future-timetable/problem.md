# Far-Future Timetable

A city is planning its [bus timetables](https://en.wikipedia.org/wiki/Public_transport_timetable) decades ahead. Times are counted in minutes from minute 0. Each bus line is described by three numbers:

- `P`: a bus leaves every `P` minutes.
- `S`: the first bus leaves at minute `S`.
- `E`: the line closes after minute `E`. A bus that leaves exactly at minute `E` still runs.

So a line has departures at minutes `S`, `S + P`, `S + 2P`, `S + 3P` and so on, for as long as the minute is no later than `E`.

The planners pick a minute `T` far in the future and ask:

1. How many buses leave at exactly minute `T`?
2. How many buses leave in total, over all lines, from minute 0 up to and including minute `T`?

`T` and `E` can be as large as 10¹⁸, so use [64-bit integers](https://en.wikipedia.org/wiki/Integer_%28computer_science%29) (a [`long` in Java](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html)).

## Input

The first line is `T`. The second line says how many bus lines there are. Each line after that is one bus line: `P`, `S` and `E`.

## Output

Two numbers separated by a space: the departures at minute `T`, then the total departures up to minute `T`.

## Example 1

```text
100
4
10 0 1000
7 2 50
3 1 500
25 5 1000
```

- Line 1 leaves at 0, 10, 20, …, 100. That's 11 departures up to minute 100 and one of them is at 100.
- Line 2 leaves at 2, 9, 16, …, 44. The next one would be at 51, but the line closes after minute 50. That's 7 departures.
- Line 3 leaves at 1, 4, 7, …, 100. That's 34 departures, including one at 100.
- Line 4 leaves at 5, 30, 55 and 80. That's 4.

2 buses leave at minute 100 and 11 + 7 + 34 + 4 = 56 leave in total. The answer is `2 56`.

## Example 2

```text
30
3
5 0 20
4 2 100
6 0 30
```

- Line 1 leaves at 0, 5, 10, 15 and 20, then closes. 5 departures, none at minute 30.
- Line 2 leaves at 2, 6, 10, …, 30. 8 departures, including one at 30.
- Line 3 leaves at 0, 6, 12, 18, 24 and 30. 6 departures, including one at 30. It closes after minute 30, but that bus still runs.

The answer is `2 19`.
