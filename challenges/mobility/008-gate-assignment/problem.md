# Gate Assignment

An airport assigns every arriving flight to a [**gate**](https://en.wikipedia.org/wiki/Gate_%28airport%29). Gates are numbered from 1. A flight stays at its gate from its arrival time until its departure time.

Flights are handled one at a time, in order of arrival. Each flight is given the **lowest-numbered gate that is free at the minute it arrives**. A gate is free if the flight that was using it leaves at or before that minute, so a gate freed at 09:00 can take a flight that arrives at 09:00. If every gate that has been opened so far is busy, the airport opens the next new gate.

Times are written as `HH:MM`, all on the same day. The flights are listed in order of arrival.

How many gates does the airport end up using, and how many flights were given gate 1?

## Input

The first line says how many flights there are. Each line after that is one flight: its arrival time and its departure time.

## Output

Two numbers separated by a space: the number of gates used, then the number of flights that used gate 1.

## Example 1

```text
4
08:00 09:00
08:30 09:30
09:00 10:00
09:15 09:45
```

- The first flight takes gate 1, busy until 09:00.
- At 08:30 gate 1 is busy, so the second flight opens gate 2, busy until 09:30.
- At 09:00 gate 1 has just been freed, so the third flight takes gate 1 again, busy until 10:00.
- At 09:15 gates 1 and 2 are both busy, so the fourth flight opens gate 3.

Three gates are used, and gate 1 served 2 flights. The answer is `3 2`.

## Example 2

```text
2
10:00 10:30
11:00 11:20
```

The first flight has left long before the second arrives, so both use gate 1. The answer is `1 2`.
