# Speed Check

A [speed camera](https://en.wikipedia.org/wiki/Traffic_enforcement_camera) on a main road recorded the speed of every car that drove past, in km/h. How many cars were over the [speed limit](https://en.wikipedia.org/wiki/Speed_limit)? A car going exactly at the limit is not speeding.

## Input

1. The speed limit.
2. How many speeds follow.
3. The recorded speeds, separated by spaces.

## Output

The number of cars that were speeding.

## Example

```text
50
6
48 52 50 61 35 51
```

52, 61 and 51 are over 50. The car at exactly 50 is fine. The answer is `3`.
