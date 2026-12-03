# The Busiest Block

The city is a grid of intersections. A traffic camera at each one counted the cars that passed in an hour. The council wants to close one **2 × 2 block** of intersections to traffic for a street festival, and it needs the block with the **most traffic** to plan diversions.

Find the largest total of any 2 × 2 square of neighbouring cells in the grid.

The first line of your input is the number of rows and columns. Each line after that is one row of the grid.

Example input:

```text
3 4
1 5 2 0
3 9 1 4
2 2 8 5
```

The best block is the four cells `9 1 / 2 8`, in rows 2 and 3, columns 2 and 3. Its total is `20`.
