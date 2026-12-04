# Parking Fees

A car park logs every car's number plate, the time it came in and the time it left, all on the same day. These are the rules on the price board:

1. A stay of **30 minutes or less** is **free**.
2. Otherwise, the car pays **€1.50 for every started hour** of the **whole** stay. 31 minutes counts as 1 hour, and 61 minutes counts as 2 hours.
3. Nobody pays more than **€12.00** for a day.

How much money did the car park take? Submit the total in **cents** (€1.50 is 150 cents), as a whole number.

The first line of your input is how many cars follow. Each line after that is one car: its plate, its entry time and its exit time, as `HH:MM`.

Example input:

```text
4
AB-12-CD 08:00 08:25
12-AB-34 08:00 08:31
AB-34-56 09:15 11:16
11-22-ZZ 07:00 19:30
```

- 25 minutes is free.
- 31 minutes is 1 started hour: 150.
- 2 hours 1 minute is 3 started hours: 450.
- 12 hours 30 minutes is 13 started hours, which would be 1950, but the daily maximum is 1200.

The answer is `1800`.
