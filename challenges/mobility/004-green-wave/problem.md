# Green Wave

A car drives down a long avenue full of traffic lights. Distances are measured in **seconds of driving**: a light at position 50 is reached after 50 seconds if the car never stops. The car starts at position 0 at time 0.

Every light repeats the same cycle: **green** for `g` seconds, then **red** for `r` seconds. The lights are not synchronised. Each one has an **offset** `o`: at time `t`, work out `(t + o) mod (g + r)`. If the result is **less than `g`**, the light is green. Otherwise it is red.

When the car reaches a light:

- If it is green, the car drives straight through.
- If it is red, the car waits until the moment it turns green, then drives on.

At what time does the car reach the end of the avenue?

Your input starts with the avenue's length, then the number of lights. Each line after that is one light: its position, `g`, `r` and `o`. Lights are listed in the order the car reaches them.

Example input:

```text
100
3
20 10 20 0
50 15 15 5
80 5 25 10
```

- The car reaches light 1 at time 20. (20 + 0) mod 30 = 20, which is not less than 10, so it is red. It turns green when the cycle restarts, at time 30.
- It reaches light 2 at 30 + 30 = 60. (60 + 5) mod 30 = 5, which is less than 15: green.
- It reaches light 3 at 90. (90 + 10) mod 30 = 10, which is not less than 5: red. The cycle restarts 30 − 10 = 20 seconds later, at 110.
- The end is 20 seconds further on.

The answer is `130`.
