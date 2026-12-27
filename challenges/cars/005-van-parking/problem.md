# Room for a Van

A [parking garage](https://en.wikipedia.org/wiki/Multistorey_car_park) keeps a map of which spaces are taken. The map is a grid: each row is a floor and each column is a space on that floor. `0` means the space is free and `1` means it's taken.

Vans need more room than cars. A van that needs `K` spaces must find `K` free spaces **next to each other on the same floor**.

A queue of vans arrives, one after another. Each van takes the first place where it fits: the lowest floor that has room and on that floor, the place that starts at the lowest space number. Once a van has parked, its spaces are taken for every van that comes after it. If a van fits nowhere, it is **turned away** and the next van tries.

Floors and spaces are numbered from 1. Work out where every van ends up.

## Input

The grid comes first, one line per floor. After a blank line, one line has the number of spaces each van needs, in the order they arrive.

## Output

For every van that parked, multiply its floor by the first space it takes. Add up the results. Vans that are turned away add nothing.

## Example 1

```text
0 0 1 0 0
0 0 0 0 1

2 3 2 2 1
```

- Van 1 needs 2 spaces. Floor 1 has spaces 1 and 2 free, so it parks there.
- Van 2 needs 3. Floor 1 has no 3 free spaces in a row, but floor 2 has spaces 1 to 3.
- Van 3 needs 2 and takes spaces 4 and 5 on floor 1.
- Van 4 needs 2. Floor 1 is full and floor 2 only has space 4 free. It's turned away.
- Van 5 needs 1 and parks on floor 2, space 4.

The four parked vans give 1 × 1, 2 × 1, 1 × 4 and 2 × 4. The answer is 1 + 2 + 4 + 8 = `15`.

## Example 2

```text
1 0 0 0
0 0 1 0

3 2 2 1 1
```

- Van 1 takes spaces 2 to 4 on floor 1, which fills it up.
- Van 2 takes spaces 1 and 2 on floor 2.
- Van 3 needs 2, but only space 4 on floor 2 is free. Turned away.
- Van 4 parks on floor 2, space 4.
- Van 5 finds every space taken. Turned away.

The three parked vans give 1 × 2, 2 × 1 and 2 × 4. The answer is 2 + 2 + 8 = `12`.
