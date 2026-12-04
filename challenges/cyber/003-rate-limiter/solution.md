# A window over the accepted requests

Convert each time to seconds since midnight. Keep the accepted times in an array, in order, and an index `start` that marks the oldest one still inside the 60-second window. Before deciding on a new request, move `start` past everything that is 60 or more seconds old. The number of recent accepted requests is then `accepted - start`.

```java
static int seconds(String time) {
  String[] p = time.split(":");
  return Integer.parseInt(p[0]) * 3600 + Integer.parseInt(p[1]) * 60
      + Integer.parseInt(p[2]);
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int limit = in.nextInt();
  int n = in.nextInt();
  int[] accepted = new int[n];
  int count = 0, start = 0, rejected = 0;
  for (int i = 0; i < n; i++) {
    int t = seconds(in.next());
    while (start < count && t - accepted[start] >= 60) start++;
    if (count - start < limit) {
      accepted[count++] = t;
    } else {
      rejected++;
    }
  }
  System.out.println(rejected);
}
```

Only **accepted** requests go into the array, which is the "rejected requests never count" rule. `start` only ever moves forward, so the whole log takes **O(n)** time, even though it looks like a loop inside a loop.
