# Festival Block

The city is laid out as a [grid](https://en.wikipedia.org/wiki/Grid_plan) of [intersections](https://en.wikipedia.org/wiki/Intersection_%28road%29) and a [traffic camera](https://en.wikipedia.org/wiki/Traffic_camera) at each one counted the cars that went through it in an hour. The council wants to close a square block of `K` × `K` intersections for a street festival. Closing busy streets causes the most trouble, so to plan the diversions it first needs to know which square has the **most** traffic.

Some intersections are already closed for [roadworks](https://en.wikipedia.org/wiki/Roadworks). They show `-1` instead of a count and the festival square is not allowed to include any of them.

A square is described by its **top-left** intersection. For a 2 × 2 square with its top-left at row 1, column 1, the four intersections are (1, 1), (1, 2), (2, 1) and (2, 2). Its traffic is the sum of their four counts.

Look at every possible `K` × `K` square that fits inside the grid and has no roadworks and find the one with the largest total. If several squares tie, pick the one with the smallest row and among those, the smallest column. Rows and columns are numbered from 1.

## Input

The first line is `K`. The second line has the number of rows and columns. Each line after that is one row of the grid.

## Output

Three numbers separated by spaces: the largest total, then the row and the column of that square's top-left intersection.

## Example 1

```text
2
3 4
1 5 2 0
3 9 -1 4
2 2 8 5
```

A 3 × 4 grid holds six 2 × 2 squares. Four of them include the `-1` in row 2, column 3, so they are not allowed. The other two are:

- top-left at row 1, column 1: 1 + 5 + 3 + 9 = 18
- top-left at row 2, column 1: 3 + 9 + 2 + 2 = 16

The answer is `18 1 1`.

## Example 2

```text
2
3 3
5 1 5
1 5 1
-1 1 5
```

The square at row 2, column 1 includes the roadworks. The other three squares all total 12: (1, 1) is 5 + 1 + 1 + 5, (1, 2) is 1 + 5 + 5 + 1 and (2, 2) is 5 + 1 + 1 + 5. On a tie we take the smallest row, then the smallest column. The answer is `12 1 1`.
