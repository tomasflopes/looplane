# Treasure Run

A [dungeon](https://en.wikipedia.org/wiki/Dungeon_crawl) is a grid of rooms. Each room is one of two things:

- A **wall**, written `-1`. You can't enter it.
- A room with treasure, written as a number from 0 up. Entering it collects that much treasure.

You start in the top-left room and want to reach the bottom-right room. In each step you may only move one room **right** or one room **down**, never left or up. The start and end rooms are never walls. You collect the treasure of the start room, the end room and every room you pass through.

What is the most treasure you can collect on a way from the start to the end? If walls block every way, the answer is `-1`.

## Input

The first line has the number of rows and columns. Each line after that is one row of the grid.

## Output

The largest total treasure, or `-1`.

## Example 1

```text
3 3
0 5 -1
2 -1 7
3 4 1
```

Going right first leads into a dead end: the room below the 5 is a wall and the room to its right is a wall too. So the only way to the end is down, down, right, right, passing through 0, 2, 3, 4 and 1. That's 10 treasure. The answer is `10`.

## Example 2

```text
2 2
0 -1
-1 0
```

Both ways from the start run into a wall. The answer is `-1`.

## Example 3

```text
2 3
1 2 3
4 5 6
```

There are three ways: 1 + 2 + 3 + 6 = 12, 1 + 2 + 5 + 6 = 14 and 1 + 4 + 5 + 6 = 16. The answer is `16`.
