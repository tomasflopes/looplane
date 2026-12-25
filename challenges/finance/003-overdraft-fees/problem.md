# Overdraft Fees

A bank lets customers spend more than they have, which is called an [**overdraft**](https://en.wikipedia.org/wiki/Overdraft), but it charges for it. Amounts are in cents.

The rule is simple. After every **withdrawal**, if the [balance](https://en.wikipedia.org/wiki/Balance_%28accounting%29) is below zero, the bank charges a fee of 500 cents (5.00 euros) and takes it out of the account right away. The fee itself can push the balance lower, but it doesn't cause another fee. A **deposit** never causes a fee, even if the balance is still negative afterwards.

How many fees were charged, and what is the final balance?

## Input

The first line is the starting balance. The second line says how many transactions there are and the third line has the transactions in order: a positive number is a deposit and a negative number is a withdrawal.

## Output

Two numbers separated by a space: the number of fees, then the final balance in cents.

## Example 1

```text
10000
5
-4000 -7000 2000 -1000 100
```

| Transaction | Balance after                   | Fee?            |
| ----------- | ------------------------------- | --------------- |
| -4000       | 6000                            | no              |
| -7000       | -1000, then -1500 after the fee | yes             |
| 2000        | 500                             | deposit         |
| -1000       | -500, then -1000 after the fee  | yes             |
| 100         | -900                            | deposit, no fee |

There were 2 fees. The answer is `2 -900`.

## Example 2

```text
0
2
-100 -50
```

The first withdrawal leaves -100, so the fee makes it -600. The second leaves -650 and another fee makes it -1150. The answer is `2 -1150`.
