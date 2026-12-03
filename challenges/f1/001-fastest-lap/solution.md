# Finding a minimum

Keep track of the best (smallest) lap time seen so far. Start with the first value, then compare every remaining value to it.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int fastest = Integer.MAX_VALUE;
for (int i = 0; i < n; i++) {
  int lap = in.nextInt();
  if (lap < fastest) {
    fastest = lap;
  }
}
System.out.println(fastest);
```

The loop visits each lap once, so it takes **O(n)** time and uses **O(1)** extra space.
