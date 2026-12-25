# Fuel Stops

You're driving along a straight [motorway](https://en.wikipedia.org/wiki/Controlled-access_highway) that is `L` km long. With a full tank, your car can drive `R` km. You set off from km 0 with a full tank and whenever you stop at a [fuel station](https://en.wikipedia.org/wiki/Filling_station) you fill the tank right up again.

What is the **smallest number of fuel stops** you need to reach the end of the motorway?

A few things to watch out for:

- The fuel stations are listed in no particular order.
- You reach the end if your fuel lasts exactly to km `L`. The same goes for a station: you can reach a station that is exactly `R` km away.
- On some motorways two stations are further apart than a full tank can take you. Then the end can't be reached at all and the answer is `-1`.

## Input

The first line has `L` and `R`. The second line says how many stations there are and the third line has the position of every station, in km from the start.

## Output

The smallest number of stops, or `-1` if the end can't be reached.

## Example 1

```text
500 200
5
340 90 420 180 250
```

Sorted, the stations are at km 90, 180, 250, 340 and 420. With a full tank you can get to km 200.

One way to do it with 2 stops: fill up at km 180, so you can now reach km 380. Fill up again at km 340, so you can reach km 540, which is past the end. One stop isn't enough: no station lets you reach km 500 from a single refill. The answer is `2`.

## Example 2

```text
300 100
5
250 50 100 200 150
```

A full tank gets you to km 100. Stop at km 100 and you can reach km 200. Stop at km 200 and you can reach km 300, exactly the end. The answer is `2`.

## Example 3

```text
400 150
2
100 300
```

You can reach km 100 and fill up there, which gets you to km 250. The next station is at km 300, out of reach. The answer is `-1`.
