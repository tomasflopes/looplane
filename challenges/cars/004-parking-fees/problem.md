# Parking Fees

A car park writes down the [number plate](https://en.wikipedia.org/wiki/Vehicle_registration_plate) of every car, the time it came in and the time it left. All the times are on the same day. The price board says:

1. If you stay **30 minutes or less**, parking is free.
2. Otherwise you pay **€1.50 for every hour or part of an hour** of your whole stay. The 30 free minutes are not taken off, so 31 minutes costs one hour and 61 minutes costs two hours.
3. Nobody pays more than **€12.00** in a day.

How much money did the car park take?

## Input

The first line says how many cars there are. Each line after that is one car: its plate, the time it came in and the time it left, as `HH:MM`.

## Output

The total [takings](https://en.wikipedia.org/wiki/Revenue) in **cents**, as a whole number. €1.50 is 150 cents.

## Example 1

```text
4
AB-12-CD 08:00 08:25
12-AB-34 08:00 08:31
AB-34-56 09:15 11:16
11-22-ZZ 07:00 19:30
```

- 25 minutes: free.
- 31 minutes: one started hour, 150.
- 2 hours and 1 minute: three started hours, 450.
- 12 hours and 30 minutes: thirteen started hours would be 1950, but the daily maximum is 1200.

150 + 450 + 1200 = 1800. The answer is `1800`.

## Example 2

```text
4
AA-11-BB 10:00 10:30
BB-22-CC 10:00 11:00
CC-33-DD 10:00 11:01
DD-44-EE 06:00 14:00
```

- Exactly 30 minutes is still free.
- Exactly 60 minutes is one hour, 150.
- 61 minutes has started a second hour, 300.
- 8 hours is 8 × 150 = 1200, which is exactly the maximum.

The answer is `1650`.
