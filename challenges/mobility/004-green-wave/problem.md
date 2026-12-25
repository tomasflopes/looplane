# Green Wave

A car drives down a long avenue full of [traffic lights](https://en.wikipedia.org/wiki/Traffic_light). To keep things simple, distances on the avenue are measured in seconds of driving: a light at position 50 is reached 50 seconds after the start, if the car never stops. The car starts at position 0 at time 0.

## How the lights work

Every light repeats the same [cycle](https://en.wikipedia.org/wiki/Traffic_light_control_and_coordination) over and over: green for `g` seconds, then red for `r` seconds, then green again. A full cycle lasts `g + r` seconds.

The lights are not [synchronised](https://en.wikipedia.org/wiki/Green_wave), so each one has its own **offset** `o`, which says how far into its cycle it already was at time 0. To find out what a light shows at time `t`, work out where it is in its cycle:

```text
position in cycle = (t + o) mod (g + r)
```

[`mod`](https://en.wikipedia.org/wiki/Modulo) is the remainder after division (`%` in Java). If the position in the cycle is less than `g`, the light is green. Otherwise it's red.

For example, take a light with `g = 10`, `r = 20` and `o = 0`. Its cycle is 30 seconds long. At time 25, the position is 25, which is not less than 10, so it's red. It turns green again when the next cycle starts, at time 30.

## Driving

When the car reaches a light:

- If the light is green, it drives straight through.
- If it's red, the car waits until it turns green, then drives on. A red light turns green at the end of its cycle, `(g + r) − position` seconds later.

Waiting delays the car, so it reaches every later light later too. At what time does the car reach the end of the avenue?

## Input

The first line is the length of the avenue and the second is the number of lights. Each line after that is one light: its position, `g`, `r` and `o`. The lights are listed in the order the car reaches them.

## Output

The time when the car reaches the end of the avenue.

## Example 1

```text
100
3
20 10 20 0
50 15 15 5
80 5 25 10
```

- The car reaches light 1 at time 20. Its position in the cycle is (20 + 0) mod 30 = 20, which is not less than 10, so it's red. It turns green 30 − 20 = 10 seconds later, at time 30.
- Light 2 is 30 seconds further on, so the car gets there at 60. (60 + 5) mod 30 = 5, which is less than 15: green.
- Light 3 is reached at 90. (90 + 10) mod 30 = 10, which is not less than 5: red. It turns green 30 − 10 = 20 seconds later, at 110.
- The end of the avenue is 20 seconds further on, at 130.

The answer is `130`.

## Example 2

```text
60
2
10 5 5 0
30 10 10 3
```

- Light 1 is reached at 10. (10 + 0) mod 10 = 0, less than 5: green.
- Light 2 is reached at 30. (30 + 3) mod 20 = 13, not less than 10: red. It turns green 20 − 13 = 7 seconds later, at 37.
- The end is 30 seconds further on, at 67.

The answer is `67`.
