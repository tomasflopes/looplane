# Scan Analysis

A [medical scan](https://en.wikipedia.org/wiki/Medical_imaging) is stored as a grid of brightness values from 0 (dark) to 9 (bright). A cell counts as **bright** if its value is at least `T`. The analysis software looks for two kinds of bright cells.

## Neighbours

Every cell has up to 8 neighbours: the 4 [**direct**](https://en.wikipedia.org/wiki/Von_Neumann_neighborhood) ones (up, down, left and right) and the 4 [**diagonal**](https://en.wikipedia.org/wiki/Moore_neighborhood) ones. In this grid, the cell `X` has the 8 neighbours marked with letters:

```text
a b c
d X e
f g h
```

`b`, `d`, `e` and `g` are its direct neighbours. A cell on the edge of the grid simply has fewer neighbours. The area outside the grid doesn't count as anything.

## What to count

1. **Hot spots.** A bright cell that is strictly brighter than all of its neighbours, diagonal ones included. A neighbour with the same value means it's not a hot spot.
2. [**Edge cells.**](https://en.wikipedia.org/wiki/Edge_detection) A bright cell with at least one direct neighbour that is **not** bright. These mark the outline of a bright area. Only the 4 direct neighbours are checked here and the outside of the grid doesn't count.

A bright cell can be both a hot spot and an edge cell. Dim cells are never either.

## Input

The first line is `T`. The second line has the number of rows and columns. Each line after that is one row of the grid.

## Output

Two numbers separated by a space: the number of hot spots, then the number of edge cells.

## Example 1

```text
5
3 4
5 2 3 3
1 7 1 8
0 2 6 7
```

The bright cells (5 or more) are the 5, the 7 in row 2, the 8, the 6 and the 7 in row 3.

Hot spots:

- The 7 in row 2 is brighter than all 8 cells around it, including the 5 and the 6 on its diagonals. Hot spot.
- The 8 is brighter than its 5 neighbours. Hot spot.
- The 5 has the 7 diagonally below it. The 6 has the 7 diagonally above it. The 7 in row 3 has the 8 directly above it. None of these are hot spots.

Edge cells: the 5, the 7 in row 2, the 8 and the 6 each have a dim cell directly next to them. The 7 in row 3 only touches the 8, the 6 and the outside of the grid, so it is not an edge cell.

That's 2 hot spots and 4 edge cells. The answer is `2 4`.

## Example 2

```text
4
3 3
4 4 0
0 9 0
4 0 5
```

The bright cells are the two 4s at the top, the 9, the 4 at the bottom left and the 5. Only the 9 is a hot spot: every other bright cell touches the 9, at least diagonally. All five bright cells have a dim direct neighbour, so they are all edge cells. The answer is `1 5`.
