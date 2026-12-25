# Waiting Time

A bus line runs to a fixed [timetable](https://en.wikipedia.org/wiki/Public_transport_timetable) and each bus has room for `C` passengers. Throughout the day, people arrive at the stop and join the queue in the order they arrive.

When a bus leaves, it takes people from the **front** of the queue, one at a time, as long as two things are true:

- the person arrived at or before the moment the bus leaves, and
- there is still a free seat.

Anyone who doesn't fit stays at the front of the queue and waits for the next bus.

A passenger's **waiting time** is the time their bus left minus the time they arrived, in minutes. Work out:

1. The total waiting time of everyone who got on a bus.
2. How many people were still waiting at the stop after the last bus had gone.

## Input

There are five lines:

1. `C`, the capacity of each bus.
2. The number of buses.
3. The departure times of the buses.
4. The number of passengers.
5. The arrival times of the passengers.

All times are written as `HH:MM` on the same day and both lists are already in time order.

## Output

Two numbers separated by a space: the total waiting time in minutes, then the number of people left at the stop.

## Example 1

```text
2
3
08:00 08:10 08:20
5
07:55 07:58 07:59 08:05 08:21
```

- The 08:00 bus takes the passengers who arrived at 07:55 and 07:58. They waited 5 and 2 minutes. The bus is now full, so the 07:59 passenger stays behind.
- The 08:10 bus takes the 07:59 and 08:05 passengers, who waited 11 and 5 minutes.
- The 08:20 bus leaves empty, because the last passenger only arrives at 08:21. That passenger is still waiting at the end.

The total is 5 + 2 + 11 + 5 = 23 minutes and 1 person is left. The answer is `23 1`.

## Example 2

```text
3
2
09:00 09:15
6
08:40 08:50 08:55 08:58 09:00 09:20
```

- The 09:00 bus takes the first three people in the queue, who waited 20, 10 and 5 minutes. It's full, so the 08:58 and 09:00 passengers stay behind. Note that the 09:00 passenger arrived just in time for this bus, but there was no room.
- The 09:15 bus takes the 08:58 and 09:00 passengers, who waited 17 and 15 minutes.
- The 09:20 passenger arrives after the last bus.

The total is 20 + 10 + 5 + 17 + 15 = 67 minutes. The answer is `67 1`.
