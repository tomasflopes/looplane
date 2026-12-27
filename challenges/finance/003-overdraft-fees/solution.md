# Apply the transaction, then check for a fee

## The idea

Simulate the account. Keep the `balance`. For each transaction:

1. Add the amount to the balance.
2. If the amount was negative (a withdrawal) **and** the new balance is below zero, charge the fee: take 500 off the balance.

Both conditions are needed. A deposit that leaves the balance negative has `amount > 0` so no fee. A withdrawal that leaves the balance at exactly 0 or above isn't charged either.

The fee is taken off the balance immediately, but the check happens only once per transaction, so the fee can't trigger another fee.

## Tracing the example

Example 2: start 0, transactions `-100 -50`.

| Transaction | Balance before the fee | Withdrawal and negative? | Balance after |
| ----------- | ---------------------- | ------------------------ | ------------- |
| -100        | -100                   | yes, fee 500             | -600          |
| -50         | -650                   | yes, fee 500             | -1150         |

Two fees were charged and the balance is -1150. The answer is `-1150`.

## The code

```java
Scanner in = new Scanner(System.in);
long balance = in.nextLong();
while (in.hasNextLong()) {
  long amount = in.nextLong();
  balance += amount;
  if (amount < 0 && balance < 0) {
    balance -= 500;
  }
}
System.out.println(balance);
```

`hasNextLong()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

The order of the two steps matters: the amount goes in **first** and the fee is decided **after**. Checking the balance before adding the transaction would charge the wrong withdrawals.

One pass over the transactions: **O(n)**.
