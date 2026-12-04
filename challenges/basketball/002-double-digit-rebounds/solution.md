# Greater than or equal

"10 or more" includes 10 itself, so the test is `>= 10`, not `> 10`.

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
int games = 0;
for (int i = 0; i < n; i++) {
  if (in.nextInt() >= 10) {
    games++;
  }
}
System.out.println(games);
```

Reading the problem's wording carefully ("more than" or "or more") is half of getting comparisons right. **O(n)** time, **O(1)** extra space.
