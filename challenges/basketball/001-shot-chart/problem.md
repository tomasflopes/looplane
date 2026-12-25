# Shot Chart

The stats team logged every shot one player took over several seasons. Each shot is written as one symbol:

- `X`: a miss, worth 0 points.
- `1`: a made [free throw](https://en.wikipedia.org/wiki/Free_throw), worth 1 point.
- `2`: a made shot from inside the [three-point line](https://en.wikipedia.org/wiki/Three-point_field_goal), worth 2 points.
- `3`: a made [three-pointer](https://en.wikipedia.org/wiki/Three-point_field_goal), worth 3 points.

How many points did the player score in total?

## Input

The first line says how many shots there are. The second line has the shots, separated by spaces.

## Output

The player's total points.

## Example

```text
6
X 2 3 1 X 2
```

0 + 2 + 3 + 1 + 0 + 2 = 8. The answer is `8`.
