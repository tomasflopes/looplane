# Fuel Stops

You are driving along a straight motorway that is `L` km long. A full tank takes the car `R` km. You start at km 0 with a **full tank**, and there are fuel stations along the way. Every stop fills the tank completely.

What is the **smallest number of fuel stops** you need to reach the end of the motorway? Every station is close enough to the last one that the trip is always possible.

Your input has three lines:

1. `L` and `R`.
2. How many stations follow.
3. The position of each station in km, from the start, in increasing order.

Example input:

```text
500 200
5
90 180 250 340 420
```

One best plan stops at km 180 (the tank now reaches km 380) and at km 340 (it now reaches km 540, past the end). The answer is `2`.
