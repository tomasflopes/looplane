# Fuel Stops

You are driving along a straight motorway that is `L` km long. A full tank takes the car `R` km. You start at km 0 with a **full tank**, and every fuel stop fills the tank completely.

What is the **smallest number of fuel stops** you need to reach the end?

Two things make this harder than it looks:

- The fuel stations are listed in **no particular order**.
- Some motorways have a gap between stations that is longer than a full tank. If the end cannot be reached, submit `-1`.

Your input has three lines: `L` and `R`, the number of stations, and the position of every station in km from the start.

Example input:

```text
500 200
5
340 90 420 180 250
```

In order, the stations are at 90, 180, 250, 340 and 420. One best plan stops at km 180 (the tank now reaches km 380) and at km 340 (it now reaches km 540, past the end). The answer is `2`.

If the stations were only at km 90 and km 350, the car could reach km 90, refuel to reach km 290, and then get stuck. That input would need `-1`.
