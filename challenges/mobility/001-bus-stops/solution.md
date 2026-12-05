# Add the counts to a running total

## The idea

There is nothing clever here, and that is the point of this first problem. Make a variable called `total` that starts at 0. Read the passenger counts one at a time and add each to `total`. When the counts run out, `total` holds the answer.

The first number in the input tells you how many counts follow, which is how many times the loop has to run.

## Tracing the example

For `3 7 2 5` the total grows like this: 0, then 3, then 10, then 12, then 17. The answer is `17`.

## The code

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int total = 0;
for (int i = 0; i < n; i++) {
  total += in.nextInt();
}
System.out.println(total);
```

## Worth knowing

Each stop is read once, so the program takes **O(n)** time and a fixed amount of memory. An `int` is plenty for a few hundred counts.
