# The position of the minimum

Keep the best loss and the epoch where it happened. Only replace them when you find something **strictly** lower, so a later tie never wins.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int bestEpoch = 1;
int bestLoss = Integer.MAX_VALUE;
for (int epoch = 1; epoch <= n; epoch++) {
  int loss = in.nextInt();
  if (loss < bestLoss) {
    bestLoss = loss;
    bestEpoch = epoch;
  }
}
System.out.println(bestEpoch);
```

Storing losses as whole numbers (thousandths) instead of decimals avoids rounding surprises when comparing them. **O(n)** time, **O(1)** extra space.
