# Waiting Time

A bus line has a fixed timetable, and every bus has room for `C` passengers. Passengers arrive at the stop throughout the day and queue in the order they arrive.

When a bus departs, it takes passengers from the **front of the queue**, as long as they arrived **at or before** the departure time and there are seats left. Anyone who does not fit waits for the next bus.

For every passenger who gets on a bus, their **waiting time** is the departure time minus their arrival time, in minutes. Work out:

1. The **total** waiting time of everyone who got on a bus.
2. How many people were **still waiting** after the last bus left.

Submit both numbers on one line, separated by one space.

Your input has five lines: `C`, the number of buses, the departure times, the number of passengers, and the arrival times. All times are `HH:MM` on the same day, and both lists are in time order.

Example input:

```text
2
3
08:00 08:10 08:20
5
07:55 07:58 07:59 08:05 08:21
```

- The 08:00 bus takes the 07:55 and 07:58 passengers (waits of 5 and 2 minutes). It is now full, so 07:59 stays behind.
- The 08:10 bus takes 07:59 and 08:05 (waits of 11 and 5).
- The 08:20 bus leaves empty: the last passenger only arrives at 08:21.

The total wait is 23 minutes and 1 person is left. The answer is `23 1`.
