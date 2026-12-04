# Parsing each result

Read each result as a `String`. Handle `DNF` first, then check for a trailing `F`, cut it off, and turn what is left into a number.

```java
int[] points = {25, 18, 15, 12, 10, 8, 6, 4, 2, 1};
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int total = 0;
for (int i = 0; i < n; i++) {
  String result = in.next();
  if (result.equals("DNF")) continue;
  boolean fastest = result.endsWith("F");
  String digits = fastest ? result.substring(0, result.length() - 1) : result;
  int position = Integer.parseInt(digits);
  if (position <= 10) {
    total += points[position - 1];
    if (fastest) total += 1;
  }
}
System.out.println(total);
```

The bonus sits **inside** the `position <= 10` check, which is exactly the rule "only if the driver finished in the top 10". `continue` skips straight to the next race. **O(n)** time.
