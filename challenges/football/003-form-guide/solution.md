# A window of ten matches that slides along

## The idea

The postponed matches are not matches, so remove them first. Turn the string into an array of points, leaving out every `-`. After this, "10 consecutive played matches" is just 10 neighbours in the array.

Adding up 10 numbers for every window would repeat most of the work. Instead:

1. Add up the first 10 points. That is the form of the first window, and it is both the best and the worst so far.
2. To slide the window one match forward, the new match comes in and the oldest match drops out: `form += points[i] - points[i - 10]`.
3. After each slide, update the highest and lowest form seen.

## Tracing the example

Example 2 is `LLLLLLLLLL-WWW`. Without the `-` there are 13 played matches, with points `0 0 0 0 0 0 0 0 0 0 3 3 3`.

| Window          | Form          |
| --------------- | ------------- |
| matches 1 to 10 | 0             |
| matches 2 to 11 | 0 - 0 + 3 = 3 |
| matches 3 to 12 | 3 - 0 + 3 = 6 |
| matches 4 to 13 | 6 - 0 + 3 = 9 |

The highest form is 9 and the lowest is 0. The answer is 100 × 9 + 0 = `900`.

## The code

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
System.out.println(100 * max + min);
```

## Worth knowing

If you slid over the raw string instead, a window containing a `-` would hold only 9 played matches. Removing the postponed matches first avoids that.

Each step of the slide is constant work, so the total is **O(n)**.
