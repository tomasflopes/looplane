# One running balance

## The idea

Keep a `balance` variable that starts at 0. Add each amount to it as you read the amounts. A withdrawal is already a negative number, so a plain `+=` handles both kinds of transaction.

Money is kept in whole cents, so there are no decimals to worry about.

## Tracing the example

For `1250 -300 -450 2000`:

| Amount | Balance |
| ------ | ------- |
| start  | 0       |
| 1250   | 1250    |
| -300   | 950     |
| -450   | 500     |
| 2000   | 2500    |

The answer is `2500`.

## The code

```java
Scanner in = new Scanner(System.in);
long balance = 0;
while (in.hasNextInt()) {
  balance += in.nextInt();
}
System.out.println(balance);
```

`hasNextInt()` is true while there is another number to read, so the loop stops by itself at the end of the input.

## Worth knowing

The balance is a `long`. With a few hundred transactions an `int` would still be enough here, but money totals can grow, and a `long` is the safe habit. One pass: **O(n)** time.
