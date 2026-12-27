# Remember when each gate is free

## The idea

Simulate the airport. Keep for each gate the minute at which it becomes free, in an array `freeAt`, where position 0 is gate 1. Also keep how many flights each gate has served.

For each flight, in order:

1. Look through the gates from the first one. The first gate with `freeAt <= arrival` is the lowest free gate.
2. If none is free, open a new gate at the end of the arrays.
3. Mark the gate busy until the flight's departure time: `freeAt[gate] = departure`. Add 1 to its served count.

At the end, the number of gates is how many were opened, and `served[0]` is how many flights gate 1 served.

The number of gates stays small, so scanning the gates for every flight is fast enough.

## Tracing the example

Example 1 in minutes: the flights are `480-540`, `510-570`, `540-600` and `555-585`.

| Flight  | Gates free at arrival                               | Gate chosen | freeAt afterwards |
| ------- | --------------------------------------------------- | ----------- | ----------------- |
| 480-540 | none open yet                                       | new gate 1  | 540               |
| 510-570 | gate 1 busy until 540                               | new gate 2  | 540, 570          |
| 540-600 | gate 1 (free at 540)                                | gate 1      | 600, 570          |
| 555-585 | gate 1 until 600 and gate 2 until 570 are both busy | new gate 3  | 600, 570, 585     |

Three gates are open. Gate 1 took the first and the third flight, so it served 2. The answer is 3 × 2 = `6`.

## The code

```java
Scanner in = new Scanner(System.in);
String[] times = in.tokens().toArray(String[]::new);
int n = times.length / 2;      // two times on every line
int[] freeAt = new int[n];     // freeAt[g]: minute gate g+1 is free again
int[] served = new int[n];
int gates = 0;
for (int i = 0; i < n; i++) {
  String[] a = times[2 * i].split(":"), d = times[2 * i + 1].split(":");
  int arrival = Integer.parseInt(a[0]) * 60 + Integer.parseInt(a[1]);
  int departure = Integer.parseInt(d[0]) * 60 + Integer.parseInt(d[1]);

  int gate = -1;
  for (int g = 0; g < gates; g++) {
    if (freeAt[g] <= arrival) {
      gate = g;
      break;
    }
  }
  if (gate == -1) {
    gate = gates;
    gates++;
  }
  freeAt[gate] = departure;
  served[gate]++;
}
System.out.println(gates * served[0]);
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many lines there were.

## Worth knowing

The `break` makes sure the **lowest** free gate is chosen. Without it the loop would keep going and pick the highest one.

There can never be more gates than flights, which is why both arrays have `n` places. Each flight scans the open gates once, so the work is **O(flights × gates)**.
