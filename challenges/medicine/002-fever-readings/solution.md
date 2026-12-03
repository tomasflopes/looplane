# Reading decimal numbers

Read each temperature as a `double` and compare it with 38.0.

```java
Scanner in = new Scanner(System.in).useLocale(Locale.US);
int n = in.nextInt();
int fevers = 0;
for (int i = 0; i < n; i++) {
  double temperature = in.nextDouble();
  if (temperature >= 38.0) {
    fevers++;
  }
}
System.out.println(fevers);
```

Two things to watch:

- `useLocale(Locale.US)` makes `nextDouble` expect a **dot** as the decimal separator. On a computer set to Portuguese, it would otherwise expect a comma and fail.
- Decimal numbers are stored approximately, so comparing them with `==` is risky. `>=` against a value like 38.0 is safe here because every reading has only one decimal place. Another option is to remove the dot and work in tenths of a degree with whole numbers.

**O(n)** time, **O(1)** extra space.
