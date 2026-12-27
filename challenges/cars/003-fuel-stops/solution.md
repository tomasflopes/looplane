# Sort the stations, then always go as far as you can

## The idea

The stations come in no particular order, so sort them first. Now you can move along the motorway from left to right.

The plan is **greedy**: when you must refuel, do it at the station that is farthest along among all the stations you can still reach. That gives the longest next stretch, and no other choice can do better, because stopping earlier only leaves you with a shorter reach.

Keep a number `reach`, the farthest point your current tank can take you. It starts at `R`. While `reach` is less than `L`:

1. Walk through the sorted stations that are at or before `reach`, remembering the last one. That is `farthest`.
2. If there is none, no station is within reach and you are stuck, so the answer is `-1`.
3. Otherwise refuel there. The new `reach` is `farthest + R`, and the stop count goes up by 1.

The `next` index moves forward only, so each station is looked at once.

## Tracing the example

Example 1: `L = 500`, `R = 200`, stations sorted `90 180 250 340 420`.

| Step | Reach before | Stations within reach | Refuel at | New reach |
| ---- | ------------ | --------------------- | --------- | --------- |
| 1    | 200          | 90, 180               | 180       | 380       |
| 2    | 380          | 250, 340              | 340       | 540       |

540 is at least 500, so we are done after 2 stops.

Example 3 shows the stuck case. From a reach of 150 you can get to the station at 100, which makes the reach 250. The next station is at 300, so nothing new is in range. `farthest` stays `-1` and the answer is `-1`.

## The code

```java
Scanner in = new Scanner(System.in);
int length = in.nextInt();
int range = in.nextInt();
int[] stations = in.tokens().mapToInt(Integer::parseInt).toArray();
int n = stations.length;
Arrays.sort(stations);

int reach = range, stops = 0, next = 0;
boolean stuck = false;
while (reach < length) {
  int farthest = -1;
  while (next < n && stations[next] <= reach) {
    farthest = stations[next];
    next++;
  }
  if (farthest == -1) {
    stuck = true;
    break;
  }
  reach = farthest + range;
  stops++;
}
System.out.println(stuck ? -1 : stops);
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many values there are.

## Worth knowing

A station exactly at `reach` counts, which is why the comparison is `<=`. The same goes for reaching the end of the road exactly, which is why the outer loop uses `reach < length`.

Sorting takes **O(n log n)** and the greedy pass takes **O(n)**.
