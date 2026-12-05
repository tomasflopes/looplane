# Square and multiply

The trick is that squaring doubles the exponent. Starting from `M`, squaring gives `M²`, then `M⁴`, `M⁸`, `M¹⁶`, … so after only 60 squarings you reach `M` to the power of about 10¹⁸.

Any `E` is a sum of powers of 2: its **binary digits**. For example, 13 is 8 + 4 + 1, so `M¹³ = M⁸ × M⁴ × M¹`. Walk through the bits of `E` from the lowest: whenever a bit is 1, multiply the current square into the result. Take `mod N` after **every** multiplication so the numbers never grow.

```java
Scanner in = new Scanner(System.in);
long n = in.nextLong(), exponent = in.nextLong();
int count = in.nextInt();
long total = 0;
for (int i = 0; i < count; i++) {
  long base = in.nextLong() % n;
  long result = 1;
  long e = exponent;
  while (e > 0) {
    if (e % 2 == 1) result = result * base % n;
    base = base * base % n;
    e /= 2;
  }
  total += result;
}
System.out.println(total);
```

Each message takes about 60 steps instead of 10¹⁸: **O(log E)**. This is exactly how real encryption libraries do it, only with much bigger numbers.
