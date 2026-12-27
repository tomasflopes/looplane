# Minutes, rounding up and cents

## The idea

Work with whole numbers all the way through.

**Times.** Convert each `HH:MM` to minutes since midnight with `hours * 60 + minutes`. The stay is `exit - entry`.

**Free stays.** If the stay is 30 minutes or less, the car pays nothing. Move on to the next car. A stay of exactly 30 minutes is still free.

**Started hours.** The price is for every hour or part of an hour, so the number of hours is the stay divided by 60, **rounded up**. Java's integer division rounds down, so add 59 first: `(stay + 59) / 60`. A stay of 60 gives 119 / 60 = 1 and a stay of 61 gives 120 / 60 = 2.

**Money.** Count in cents, so 1.50 euros is 150. Then no decimals appear. The charge for one car is `min(1200, hours * 150)`.

The free half hour is not taken off the paid time. A car staying 31 minutes pays for one full hour.

## Tracing the example

Example 1:

| Stay    | Free? | Hours charged                 | Charge         |
| ------- | ----- | ----------------------------- | -------------- |
| 25 min  | yes   |                               | 0              |
| 31 min  | no    | (31 + 59) / 60 = 1            | 150            |
| 121 min | no    | (121 + 59) / 60 = 3           | 450            |
| 750 min | no    | (750 + 59) / 60 = 13, so 1950 | capped at 1200 |

The total is 0 + 150 + 450 + 1200 = 1800.

## The code

```java
static int minutes(String time) {
  String[] parts = time.split(":");
  return Integer.parseInt(parts[0]) * 60 + Integer.parseInt(parts[1]);
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int total = 0;
  while (in.hasNext()) {
    in.next();                       // the plate is not needed
    int entry = minutes(in.next());
    int exit = minutes(in.next());
    int stay = exit - entry;
    if (stay <= 30) continue;
    int hours = (stay + 59) / 60;
    total += Math.min(1200, hours * 150);
  }
  System.out.println(total);
}
```

`hasNext()` is true while there is something left to read, so the loop stops by itself at the end of the input.

## Worth knowing

The plate is read and ignored, because the price only depends on the times. Each car takes constant time, so the total is **O(n)**.
