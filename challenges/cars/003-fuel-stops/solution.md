# A greedy choice

The trick is to stop **as late as possible**: drive until you are about to run out, and refuel at the last station you passed. Stopping earlier never helps, because a later stop always takes you at least as far.

```java
Scanner in = new Scanner(System.in);
int length = in.nextInt();
int range = in.nextInt();
int n = in.nextInt();
int[] stations = new int[n];
for (int i = 0; i < n; i++) stations[i] = in.nextInt();

int reach = range;   // how far the current tank takes us
int stops = 0;
int next = 0;        // first station we have not driven past yet
while (reach < length) {
  int farthest = -1;
  while (next < n && stations[next] <= reach) {
    farthest = stations[next];
    next++;
  }
  reach = farthest + range;
  stops++;
}
System.out.println(stops);
```

This kind of algorithm, which makes the best-looking choice at each step, is called **greedy**. Each station is looked at once, so it runs in **O(n)** time.
