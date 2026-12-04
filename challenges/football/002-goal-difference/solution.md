# Splitting a token

Each result is one piece of text like `3-1`. `split("-")` cuts it into the two numbers, which `Integer.parseInt` turns into integers.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int difference = 0;
for (int i = 0; i < n; i++) {
  String[] parts = in.next().split("-");
  int scored = Integer.parseInt(parts[0]);
  int conceded = Integer.parseInt(parts[1]);
  difference += scored - conceded;
}
System.out.println(difference);
```

Scores never go below zero, so the `-` in each result is always the separator and never a minus sign. **O(n)** time.
