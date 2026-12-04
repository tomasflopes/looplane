# A sliding window

Turn the string into an array of points, skipping every `-`. Then add up the first 10. To move the window one match forward, add the match that comes in and take away the one that drops out. Each step is constant work instead of adding up 10 numbers again.

```java
Scanner in = new Scanner(System.in);
String results = in.next();
int[] points = new int[results.length()];
int n = 0;
for (char r : results.toCharArray()) {
  if (r == '-') continue;
  points[n++] = r == 'W' ? 3 : r == 'D' ? 1 : 0;
}
int form = 0;
for (int i = 0; i < 10; i++) form += points[i];
int max = form, min = form;
for (int i = 10; i < n; i++) {
  form += points[i] - points[i - 10];
  max = Math.max(max, form);
  min = Math.min(min, form);
}
System.out.println(max + " " + min);
```

Removing the postponed matches **first** keeps the window simple. If you slide over the raw string instead, a window with a `-` in it holds only 9 played matches. **O(n)** time.
