# Count the tens in each line

For each game, count how many of the five numbers are 10 or more. That one count answers both questions.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int doubles = 0, triples = 0;
for (int g = 0; g < n; g++) {
  int tens = 0;
  for (int s = 0; s < 5; s++) {
    if (in.nextInt() >= 10) tens++;
  }
  if (tens >= 2) doubles++;
  if (tens >= 3) triples++;
}
System.out.println(doubles + " " + triples);
```

Two mistakes to avoid: using `> 10` instead of `>= 10`, and an `else if` that stops a triple-double from also counting as a double-double. **O(n)** time.
