# Platforms Needed

A railway station is being redesigned and the planners want to know how many [**platforms**](https://en.wikipedia.org/wiki/Railway_platform) it needs. Each train in the timetable arrives at some minute of the day and leaves at a later minute. While a train is in the station, it occupies one platform.

A train that arrives at the very minute another train leaves can use the platform the other one just freed. So a train arriving at 09:10 can take the platform of a train leaving at 09:10.

What is the smallest number of platforms that lets every train in the timetable stop?

Times are written as `HH:MM`. All trains arrive and leave on the same day.

## Input

The first line says how many trains there are. Each line after that is one train: its arrival time and its departure time.

## Output

The smallest number of platforms.

## Example 1

```text
3
09:00 09:10
09:05 09:30
09:10 09:20
```

At 09:05 the first two trains are in the station together, so 2 platforms are needed. At 09:10 the first train leaves just as the third arrives, so that platform is reused and there are still only 2 trains in the station. The answer is `2`.

## Example 2

```text
2
08:00 08:30
08:30 09:00
```

The second train arrives at the same minute the first one leaves, so one platform is enough. The answer is `1`.

## Example 3

```text
3
10:00 10:15
10:00 10:15
10:00 10:15
```

Three trains are in the station at the same time. The answer is `3`.
