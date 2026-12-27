# Times as minutes, and a queue as one index

## The idea

Two ideas make this problem short.

**Turn `HH:MM` into minutes.** Subtracting `08:05` from `08:10` is awkward, but 485 from 490 is easy. The number of minutes since midnight is `hours * 60 + minutes`. Convert every time once, right after reading it, and never think about clock times again.

**The queue is an index.** People board strictly in the order they arrived, so you don't need to remove anyone from a list. Keep a number `next`, the position of the person at the front of the queue. Everyone before `next` has already gone. Boarding a person means adding to `next`.

For each bus, in order, let people on while three things hold:

1. The bus still has a free seat.
2. There is a person left in the queue (`next < p`).
3. That person arrived at or before the bus leaves.

Each person who boards adds `bus - arrival` to the total waiting time. After the last bus, the people left at the stop are `p - next`.

## Tracing the example

Example 1 has capacity 2. In minutes, the buses leave at 480, 490 and 500, and the passengers arrive at 475, 478, 479, 485 and 501.

| Bus | Boards                      | Waiting added |
| --- | --------------------------- | ------------- |
| 480 | 475, 478 (full)             | 5 + 2         |
| 490 | 479, 485                    | 11 + 5        |
| 500 | nobody, 501 has not arrived | 0             |

The total is 23, and one person (the one at 501) is left. The answer is 23 × 1 = `23`.

## The code

```java
static int minutes(String time) {
  String[] parts = time.split(":");
  return Integer.parseInt(parts[0]) * 60 + Integer.parseInt(parts[1]);
}

static int[] times(String line) {
  String[] parts = line.split(" ");
  int[] result = new int[parts.length];
  for (int i = 0; i < parts.length; i++) result[i] = minutes(parts[i]);
  return result;
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int capacity = Integer.parseInt(in.nextLine());
  int[] buses = times(in.nextLine());
  int[] arrivals = times(in.nextLine());
  int p = arrivals.length;

  int next = 0;
  long wait = 0;
  for (int bus : buses) {
    int seats = capacity;
    while (seats > 0 && next < p && arrivals[next] <= bus) {
      wait += bus - arrivals[next];
      next++;
      seats--;
    }
  }
  System.out.println(wait * (p - next));
}
```

The method `times` turns a whole line into an array of minutes. Its length is the number of times on the line, so nothing has to be counted beforehand.

## Worth knowing

The `while` loop can stop for three reasons: the bus is full, the queue is empty, or the next person has not arrived yet. The third one is why the last bus above leaves empty even though a person is still in the queue.

Each person is handled once and each bus once, so this takes **O(buses + passengers)**.
