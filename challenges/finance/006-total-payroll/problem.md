# Total Payroll

A company has a [salary](https://en.wikipedia.org/wiki/Salary) scheme with a guaranteed raise. An employee's first month pays `S` cents. Every month after that pays `R` cents more than the month before: the second month pays `S + R`, the third `S + 2R`, and so on.

For one employee who is paid for `N` months, the total paid is `S + (S + R) + (S + 2R) + ... ` with `N` terms. For example with `S = 100`, `R = 10` and `N = 3` the months pay 100, 110 and 120, a total of 330.

The company has many employees and some of them are on contracts of an enormous number of months, up to 10¹⁸, so use [64-bit integers](https://en.wikipedia.org/wiki/Integer_%28computer_science%29) (a [`long` in Java](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html)). Add up what every employee is paid. The total is huge, so give it **[modulo](https://en.wikipedia.org/wiki/Modulo) 1,000,000,007**, which means the remainder after dividing by 1,000,000,007. You can take the remainder after each addition along the way; the final remainder comes out the same.

## Input

The first line says how many employees there are. Each line after that is one employee: `S`, `R` and `N`.

## Output

The total paid to all employees, modulo 1,000,000,007.

## Example 1

```text
2
100 10 3
50 5 4
```

The first employee gets 100 + 110 + 120 = 330. The second gets 50 + 55 + 60 + 65 = 230. The total is 560. The answer is `560`.

## Example 2

```text
1
5 0 4
```

With no raise, every month pays 5, for 4 months. The total is 20. The answer is `20`.

## Example 3

```text
1
1 0 1000000000000000000
```

One cent a month for 10¹⁸ months comes to 10¹⁸ cents. The remainder of 10¹⁸ after dividing by 1,000,000,007 is 49. The answer is `49`.
