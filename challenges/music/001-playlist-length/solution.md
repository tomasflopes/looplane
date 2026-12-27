# Total first, then divide and take the remainder

## The idea

Add up all the track lengths into one total of seconds. Then split that total into hours, minutes and seconds with integer division `/` and the remainder `%`.

- There are 3600 seconds in an hour, so `hours = total / 3600`.
- What is left after the hours is `total % 3600`. Divide that by 60 to get the minutes.
- The seconds are what is left after whole minutes: `total % 60`.

For the output, `printf("%d:%02d:%02d%n", ...)` does the formatting. The `02` means "at least two digits, with a zero in front if needed", so 6 minutes prints as `06`. Hours use plain `%d`, so they have no leading zeros.

## Tracing the example

For `200 185 3600` the total is 3985.

- Hours: 3985 / 3600 = 1.
- Minutes: (3985 % 3600) / 60 = 385 / 60 = 6.
- Seconds: 3985 % 60 = 25.

The output is `1:06:25`.

## The code

```java
Scanner in = new Scanner(System.in);
int total = 0;
while (in.hasNextInt()) total += in.nextInt();

int hours = total / 3600;
int minutes = (total % 3600) / 60;
int seconds = total % 60;
System.out.printf("%d:%02d:%02d%n", hours, minutes, seconds);
```

`hasNextInt()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

The total stays far below the limit of an `int` (about 2 billion), so no `long` is needed. The work is one addition per track: **O(n)**.
