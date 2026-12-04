# Simulating the bus

Keep the current load and follow the rules in order: people get off first, then the free seats are `C - load`, and the number who board is the smaller of "waiting" and "free seats".

```java
Scanner in = new Scanner(System.in);
int capacity = in.nextInt();
int n = in.nextInt();
int load = 0, left = 0;
for (int i = 0; i < n; i++) {
  int waiting = in.nextInt();
  int off = in.nextInt();
  load -= off;
  int boarding = Math.min(waiting, capacity - load);
  load += boarding;
  left += waiting - boarding;
}
System.out.println(left);
```

The order matters. If people boarded before others got off, the bus would look fuller than it is and leave too many people behind. `Math.min` is a neat way to say "as many as possible, but no more than fit". **O(n)** time.
