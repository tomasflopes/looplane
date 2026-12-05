# Faulty Odometer

A batch of cars was fitted with a faulty odometer: it **never shows the digit 4**. When it should move to a number containing a 4, it **skips** to the next number without one. So after `3` it shows `5`, after `39` it shows `50`, and after `399` it shows `500`. Every skipped number is still one kilometre less than it looks.

For example, a reading of `15` means the car has really driven 13 km: the odometer showed 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13 and 15, skipping 4 and 14.

You have the readings of a whole fleet. Work out how many kilometres the fleet has **really** driven in total.

Readings have up to 16 digits.

Your input starts with the number of cars, then one reading per line. No reading contains a 4. Submit the total real distance.

Example input:

```text
5
3
5
15
39
100
```

The real distances are 3, 4, 13, 35 and 81. The answer is `136`.
