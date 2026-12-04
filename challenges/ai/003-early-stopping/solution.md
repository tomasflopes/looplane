# A rule with state

You need two pieces of state: the best loss so far and how many epochs you have waited without improving. Stop the moment the counter reaches the patience.

```java
Scanner in = new Scanner(System.in);
int patience = in.nextInt();
int n = in.nextInt();
int best = Integer.MAX_VALUE;
int wait = 0;
int stopEpoch = n;
for (int epoch = 1; epoch <= n; epoch++) {
  int loss = in.nextInt();
  if (loss < best) {
    best = loss;
    wait = 0;
  } else {
    wait++;
    if (wait == patience) {
      stopEpoch = epoch;
      break;
    }
  }
}
System.out.println(stopEpoch);
```

Starting `stopEpoch` at `n` covers the case where training never stops early. The `break` leaves the loop as soon as the rule fires: the rest of the input is never needed. **O(n)** time.
