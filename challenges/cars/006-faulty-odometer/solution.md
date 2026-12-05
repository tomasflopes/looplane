# It counts in base 9

An odometer without the digit 4 has only 9 digits left: `0 1 2 3 5 6 7 8 9`. That makes it a counter in **base 9**, just with odd-looking digits. Give each digit its place among the nine: digits up to 3 keep their value, and 5 to 9 become 4 to 8. Then read the number in base 9, the same way you read a decimal number but multiplying by 9 instead of 10.

`39` → digits 3 and 8 → 3 × 9 + 8 = 35. `100` → 1 × 81 = 81.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
long total = 0;
for (int i = 0; i < n; i++) {
  String reading = in.next();
  long km = 0;
  for (char c : reading.toCharArray()) {
    int digit = c - '0';
    if (digit > 4) digit--;
    km = km * 9 + digit;
  }
  total += km;
}
System.out.println(total);
```

A 16-digit reading is below 9¹⁶, about 1.9 × 10¹⁵, so a `long` holds the total easily. Each reading takes one step per digit: **O(digits)** instead of **O(kilometres)**.
