# One total, one loop

Read how many stops there are, then use a variable called `total` and add every passenger count to it.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int total = 0;
for (int i = 0; i < n; i++) {
  total += in.nextInt();
}
System.out.println(total);
```

Every stop is processed once: **O(n)** time, **O(1)** extra space.
