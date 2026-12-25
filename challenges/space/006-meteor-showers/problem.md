# Meteor Showers

An [observatory](https://en.wikipedia.org/wiki/Observatory) tracks three [meteor showers](https://en.wikipedia.org/wiki/Meteor_shower). The first can be seen every `a` days, the second every `b` days and the third every `c` days. So on days `a`, `2a`, `3a` and so on the first shower is visible, and the same goes for the other two with their own periods. Several showers can be visible on the same day.

Starting from day 1, the observatory asks two questions about the first `D` days:

1. On how many days is **at least one** shower visible?
2. On how many days are **all three** showers visible at once?

`D` can be as large as 10¹⁸, so use [64-bit integers](https://en.wikipedia.org/wiki/Integer_%28computer_science%29) (a [`long` in Java](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html)).

The observatory has many such questions. The answers get large, so give each total **[modulo](https://en.wikipedia.org/wiki/Modulo) 1,000,000,007**, which means the remainder after dividing by 1,000,000,007. You can take the remainder after each addition along the way; the final remainder comes out the same.

## Input

The first line says how many questions there are. Each line after that is one question: `D`, `a`, `b` and `c`.

## Output

Two numbers separated by a space: the total of the answers to the first kind of question over all lines, then the total for the second kind, both modulo 1,000,000,007.

## Example 1

```text
1
30 2 3 5
```

In the first 30 days, the showers are visible on every day that is a multiple of 2, 3 or 5. That's 22 days: all the days except 1, 7, 11, 13, 17, 19, 23 and 29. Only day 30 is a multiple of all three. The answer is `22 1`.

## Example 2

```text
2
30 2 3 5
10 4 6 10
```

The first line gives 22 and 1 as before. For the second line, the showers are visible on days 4, 6, 8 and 10, which is 4 days. They are never all visible together, since that would need a multiple of 60. The totals are 22 + 4 = 26 and 1 + 0 = 1. The answer is `26 1`.

## Example 3

```text
1
1000000000000000000 1 1 1
```

All three showers are visible every day, so both counts are 10¹⁸. The remainder of 10¹⁸ after dividing by 1,000,000,007 is 49. The answer is `49 49`.
