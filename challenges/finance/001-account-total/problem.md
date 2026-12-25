# Account Total

A bank account has had hundreds of [transactions](https://en.wikipedia.org/wiki/Financial_transaction). Each one is a whole number of **cents**, so 12.50 euros is written as `1250`. A positive number is a [deposit](https://en.wikipedia.org/wiki/Deposit_%28finance%29) and a negative number is a withdrawal.

The account started with nothing in it. What is the [balance](https://en.wikipedia.org/wiki/Balance_%28accounting%29) now? The balance can be negative.

## Input

The first line says how many transactions there are. The second line has the amounts, separated by spaces.

## Output

The final balance in cents.

## Example

```text
4
1250 -300 -450 2000
```

1250 - 300 - 450 + 2000 = 2500. The answer is `2500`.

Your real input has between 600 and 900 transactions, so you will want a program to read it.
