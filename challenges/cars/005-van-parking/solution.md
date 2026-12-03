# Runs inside each row

Go through the grid one row at a time. In each row, count how many free spaces you have seen in a row so far, and reset the counter to zero at the start of each floor and at every taken space. Whenever the counter is at least `K`, the last `K` spaces are free, so that is one more place to park.

```java
Scanner in = new Scanner(System.in);
int k = in.nextInt();
int floors = in.nextInt();
int spaces = in.nextInt();
int[][] grid = new int[floors][spaces];
for (int f = 0; f < floors; f++)
  for (int s = 0; s < spaces; s++)
    grid[f][s] = in.nextInt();

int placements = 0;
for (int f = 0; f < floors; f++) {
  int run = 0;                       // reset for every floor
  for (int s = 0; s < spaces; s++) {
    if (grid[f][s] == 0) {
      run++;
    } else {
      run = 0;
    }
    if (run >= k) placements++;
  }
}
System.out.println(placements);
```

Forgetting to reset `run` at the start of each floor would let a van "park" across the end of one floor and the start of the next. **O(floors × spaces)** time.
