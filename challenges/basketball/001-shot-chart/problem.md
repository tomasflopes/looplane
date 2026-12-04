# Shot Chart

The stats team logged every shot a player took over several seasons. Each shot is one symbol:

- `X`: a missed shot, worth 0 points.
- `1`: a made free throw, worth 1 point.
- `2`: a made shot from inside the three-point line, worth 2 points.
- `3`: a made three-pointer, worth 3 points.

How many points did the player score in total?

The first line of your input is how many shots follow. The second line has the shots, separated by spaces.

Example input:

```text
6
X 2 3 1 X 2
```

That is 0 + 2 + 3 + 1 + 0 + 2, so the answer is `8`.
