# Left Behind

A bus has room for `C` passengers. It leaves the depot empty and drives its route. At every stop, two things happen in this order:

1. Some passengers **get off**.
2. The people **waiting** at the stop get on, but only while there is room. Anyone who does not fit is **left behind** at the stop.

The company wants to know how many people were left behind over the whole day.

Your input starts with `C`, then the number of stops. Each line after that is one stop: how many people are **waiting**, then how many passengers **get off**. Nobody ever gets off who is not on the bus.

Example input:

```text
10
4
6 0
7 2
3 5
5 0
```

- Stop 1: nobody gets off, all 6 board. The bus holds 6.
- Stop 2: 2 get off (4 left), 6 seats are free, so 6 of the 7 board and 1 is left behind. The bus holds 10.
- Stop 3: 5 get off (5 left), all 3 board. The bus holds 8.
- Stop 4: only 2 seats are free, so 2 board and 3 are left behind.

The answer is `4`.
