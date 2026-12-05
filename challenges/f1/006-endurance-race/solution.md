# Skip whole passes of the plan

Once the first lap is out of the way, the race is the same plan over and over. A full pass takes `cycle` milliseconds, the sum of the plan. So the number of **full passes** is a single division, and what is left over is the remainder.

Only the last, partial pass needs a loop. Keep **running totals** of the plan, `prefix[i]` = time of its first `i` laps, and count how many of them fit in the remainder.

```java
Scanner in = new Scanner(System.in);
long first = in.nextLong(), d = in.nextLong();
int n = in.nextInt();
long[] prefix = new long[n + 1];
for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + in.nextLong();

if (d < first) {
  System.out.println("0 " + d);
  return;
}
long left = d - first;
long full = left / prefix[n];
long rest = left % prefix[n];
int done = 0;
while (done < n && prefix[done + 1] <= rest) done++;
System.out.println((1 + full * n + done) + " " + (rest - prefix[done]));
```

Watch the edges: a race shorter than the first lap, and a race that ends exactly on a lap line (`<=`, not `<`). Every number needs a `long`. The work is **O(n)**, no matter how long the race is.
