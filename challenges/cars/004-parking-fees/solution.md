# Rounding up with whole numbers

Convert both times to minutes since midnight and subtract. The tricky rule is "every **started** hour", which means rounding **up**. With whole numbers, `(stay + 59) / 60` rounds up, because integer division in Java rounds down.

```java
static int minutes(String time) {
  String[] parts = time.split(":");
  return Integer.parseInt(parts[0]) * 60 + Integer.parseInt(parts[1]);
}

public static void main(String[] args) {
  Scanner in = new Scanner(System.in);
  int n = in.nextInt();
  int total = 0;
  for (int i = 0; i < n; i++) {
    in.next();                       // the plate is not needed
    int entry = minutes(in.next());
    int exit = minutes(in.next());
    int stay = exit - entry;
    if (stay <= 30) continue;
    int hours = (stay + 59) / 60;
    total += Math.min(1200, hours * 150);
  }
  System.out.println(total);
}
```

Working in cents keeps everything in whole numbers, so there are no rounding surprises with decimals like 1.5. Read the order of operations in the rules carefully: the free half hour does not reduce the paid time. A 31-minute stay pays for the whole hour. **O(n)** time.
