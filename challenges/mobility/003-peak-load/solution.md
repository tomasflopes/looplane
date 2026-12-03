# Two variables at once

You need a running total (the current load) **and** the largest value it ever reached. Update the load first, then compare.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int load = 0;
int peak = 0;
for (int i = 0; i < n; i++) {
  load += in.nextInt();
  if (load > peak) {
    peak = load;
  }
}
System.out.println(peak);
```

A common mistake is to find the biggest single change instead of the biggest load. **O(n)** time, **O(1)** extra space.
