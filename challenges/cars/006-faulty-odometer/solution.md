# The odometer counts in base 9

## The idea

Counting one kilometre at a time is out of the question when a reading has 16 digits. Look for a pattern instead.

Without the digit 4, each digit of the odometer has only nine values: `0 1 2 3 5 6 7 8 9`. A counter with nine values per digit is a counter in **base 9**. Only the names of the digits look odd.

So give each digit its position in that list of nine:

| Digit shown | 0   | 1   | 2   | 3   | 5   | 6   | 7   | 8   | 9   |
| ----------- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Value       | 0   | 1   | 2   | 3   | 4   | 5   | 6   | 7   | 8   |

Digits up to 3 keep their value, and digits 5 to 9 are one less. Then read the number the way you read any number in another base. Go through the digits from left to right, and for each one do `km = km * 9 + value`. In decimal, you would multiply by 10 instead.

## Tracing the example

Take the reading `39`.

- Digit 3 has value 3, so `km = 0 * 9 + 3 = 3`.
- Digit 9 has value 8, so `km = 3 * 9 + 8 = 35`.

And `100` gives 1, then 9, then 81. The five readings in example 1 are worth 3, 4, 13, 35 and 81 km, which add up to 136.

## The code

```java
Scanner in = new Scanner(System.in);
long total = 0;
while (in.hasNext()) {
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

`hasNext()` is true while there is something left to read, so the loop stops by itself at the end of the input.

## Worth knowing

A 16-digit reading is below 9¹⁶, about 1.9 × 10¹⁵, so `long` can hold each reading and the total. Read each reading as a `String` rather than a number, so you can look at its digits one by one.

Each reading takes one step per digit, which is **O(digits)**. Counting kilometre by kilometre would take as many steps as the reading itself.
