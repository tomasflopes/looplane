# Sort first, then be greedy

Once the stations are in order, the best plan is **greedy**: drive as far as the tank allows, and refuel at the last station you passed. Stopping earlier never helps. If there is no station within reach at all, the trip is impossible.

```java
Scanner in = new Scanner(System.in);
int length = in.nextInt();
int range = in.nextInt();
int n = in.nextInt();
int[] stations = new int[n];
for (int i = 0; i < n; i++) stations[i] = in.nextInt();
Arrays.sort(stations);

int reach = range, stops = 0, next = 0;
boolean stuck = false;
while (reach < length) {
  int farthest = -1;
  while (next < n && stations[next] <= reach) {
    farthest = stations[next];
    next++;
  }
  if (farthest == -1) {
    stuck = true;
    break;
  }
  reach = farthest + range;
  stops++;
}
System.out.println(stuck ? -1 : stops);
```

`farthest == -1` means no new station came within reach since the last stop, so the car can never get further. Sorting takes **O(n log n)** and the greedy pass **O(n)**.
