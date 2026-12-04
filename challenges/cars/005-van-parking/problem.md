# Room for a Van

A parking garage is stored as a grid. Each **row** is a floor and each **column** is a space on that floor: `0` means free and `1` means taken.

A queue of vans arrives, one after another. Van `i` needs `K` **free spaces next to each other on one floor**. Each van takes the **first** place that fits: the lowest floor number, and on that floor, the lowest starting space. Once a van parks, its spaces are taken for every van after it. If no place fits, the van is **turned away** and the next van tries.

Work out how many vans were turned away, and where the **last van that did park** ended up: its floor and its first space. Floors and spaces are numbered from **1**. Submit the three numbers on one line, separated by single spaces.

Your input starts with the number of floors and spaces per floor, then one line per floor. Then comes the number of vans, and a line with the number of spaces each van needs, in arrival order.

Example input:

```text
2 5
0 0 1 0 0
0 0 0 0 1
5
2 3 2 2 1
```

- Van 1 (2 spaces) parks on floor 1 at spaces 1 to 2.
- Van 2 (3 spaces) does not fit on floor 1, so it parks on floor 2 at spaces 1 to 3.
- Van 3 (2 spaces) parks on floor 1 at spaces 4 to 5.
- Van 4 (2 spaces) finds no 2 free spaces in a row anywhere and is turned away.
- Van 5 (1 space) parks on floor 2 at space 4.

The answer is `1 2 4`.
