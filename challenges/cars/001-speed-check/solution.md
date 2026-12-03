# Counting with a condition

Read the limit first. Then go through every speed and add one to a counter whenever it is **strictly greater** than the limit.

```java
Scanner in = new Scanner(System.in);
int limit = in.nextInt();
int n = in.nextInt();
int speeding = 0;
for (int i = 0; i < n; i++) {
  if (in.nextInt() > limit) {
    speeding++;
  }
}
System.out.println(speeding);
```

Watch the comparison: `>` and `>=` give different answers when a car is exactly at the limit. **O(n)** time, **O(1)** extra space.
