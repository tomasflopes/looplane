# Follow the bus stop by stop

## The idea

This is a simulation: do exactly what the story says, in the same order. All you need to remember between stops is the number of people on board, `load`.

At every stop:

1. People get off, so `load` goes down by that number.
2. The free seats are `capacity - load`. The people who board are the smaller of "people waiting" and "free seats". `Math.min` gives you that in one go.
3. Add the boarders to `load`. Everyone who was waiting and did not board is left behind. Add them to a running count.

The order of steps 1 and 2 matters. If people boarded before others got off, the bus would look fuller than it is and too many people would be left behind.

## Tracing the example

Example 1 has capacity 10.

| Stop | Load on arrival | Off | Seats free | Waiting | Board | Left behind |
| ---- | --------------- | --- | ---------- | ------- | ----- | ----------- |
| 1    | 0               | 0   | 10         | 6       | 6     | 0           |
| 2    | 6               | 2   | 6          | 7       | 6     | 1           |
| 3    | 10              | 5   | 5          | 3       | 3     | 0           |
| 4    | 8               | 0   | 2          | 5       | 2     | 3           |

The left-behind column adds up to 1 + 3 = 4.

## The code

```java
Scanner in = new Scanner(System.in);
int capacity = in.nextInt();
int load = 0, left = 0;
while (in.hasNextInt()) {
  int waiting = in.nextInt();
  int off = in.nextInt();
  load -= off;
  int boarding = Math.min(waiting, capacity - load);
  load += boarding;
  left += waiting - boarding;
}
System.out.println(left);
```

`hasNextInt()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

The stops are handled once each, so the program takes **O(n)** time. In the code, `waiting - boarding` is the number left at this stop.
