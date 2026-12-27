# Sort arrivals and departures separately

## The idea

The number of platforms needed is the largest number of trains that are in the station at the same moment. Find it by walking through time and counting arrivals and departures.

1. Turn every time into minutes since midnight (`hours * 60 + minutes`) and sort the **arrivals** and the **departures** into two separate lists. The trains don't need to be matched up: only the count of trains present matters.
2. Go through the arrivals in order. Before a train arrives, let every train that leaves **at or before** that minute leave: for each, subtract 1 from `busy`. Using `<=` is what lets a platform be reused in the same minute.
3. Then the arriving train adds 1 to `busy`. Keep the largest `busy`.

A pointer `leaving` into the departures list only moves forward, so each departure is handled once.

## Tracing the example

Example 1 in minutes: the arrivals are 540, 545 and 550. The departures are 550, 560 and 570.

| Arrival | Departures at or before it | busy after leaving | busy after arriving | most |
| ------- | -------------------------- | ------------------ | ------------------- | ---- |
| 540     | none                       | 0                  | 1                   | 1    |
| 545     | none                       | 1                  | 2                   | 2    |
| 550     | 550                        | 1                  | 2                   | 2    |

At minute 550 the departure at 550 is counted before the arrival, so the platform is reused. The most trains at once is 2. The answer is `2`.

## The code

```java
static int minutes(String time) {
  String[] part = time.split(":");
  return Integer.parseInt(part[0]) * 60 + Integer.parseInt(part[1]);
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  String[] times = in.tokens().toArray(String[]::new);
  int n = times.length / 2;       // two times on every line
  int[] arrival = new int[n], departure = new int[n];
  for (int i = 0; i < n; i++) {
    arrival[i] = minutes(times[2 * i]);
    departure[i] = minutes(times[2 * i + 1]);
  }
  Arrays.sort(arrival);
  Arrays.sort(departure);

  int busy = 0, most = 0, leaving = 0;
  for (int i = 0; i < n; i++) {
    while (leaving < n && departure[leaving] <= arrival[i]) {
      busy--;
      leaving++;
    }
    busy++;
    most = Math.max(most, busy);
  }
  System.out.println(most);
}
```

`in.tokens()` hands over everything that is left in the input, so the length of the array tells you how many lines there were.

## Worth knowing

Every train leaves later than it arrives, so the `while` loop can never remove a train that hasn't arrived yet and `busy` never drops below 0. The `leaving < n` check stops the loop at the end of the list.

Sorting costs **O(n log n)** and the walk **O(n)**. Checking every minute of the day against every train would also work, but it does far more work.
