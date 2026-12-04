# A counter that only an improvement resets

Turn every loss into whole thousandths so the comparison with `D` is exact. Then follow the rules one epoch at a time and stop as soon as the counter reaches `P`.

```java
Scanner in = new Scanner(System.in);
int patience = in.nextInt();
long delta = Math.round(in.nextDouble() * 1000);
int n = in.nextInt();
long best = Math.round(in.nextDouble() * 1000);
int bestEpoch = 1, wait = 0, stop = n;
for (int i = 2; i <= n; i++) {
  long loss = Math.round(in.nextDouble() * 1000);
  if (best - loss > delta) {
    best = loss;
    bestEpoch = i;
    wait = 0;
  } else if (++wait == patience) {
    stop = i;
    break;
  }
}
System.out.println(stop + " " + bestEpoch);
```

The trap is updating `best` whenever the loss is lower. The best loss only moves on a real improvement, which is bigger than `D`. **O(n)** time.
