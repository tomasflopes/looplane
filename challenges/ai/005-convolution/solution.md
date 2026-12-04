# Four nested loops

Two loops choose where the top-left corner of the kernel sits. Two more loops walk over the 3 × 3 kernel and the image cells underneath it. The kernel only fits while `r + 2` and `c + 2` stay inside the image.

```java
Scanner in = new Scanner(System.in);
int[][] kernel = new int[3][3];
for (int i = 0; i < 3; i++)
  for (int j = 0; j < 3; j++)
    kernel[i][j] = in.nextInt();
int rows = in.nextInt();
int cols = in.nextInt();
int[][] image = new int[rows][cols];
for (int r = 0; r < rows; r++)
  for (int c = 0; c < cols; c++)
    image[r][c] = in.nextInt();

int best = Integer.MIN_VALUE;
for (int r = 0; r + 2 < rows; r++) {
  for (int c = 0; c + 2 < cols; c++) {
    int sum = 0;
    for (int i = 0; i < 3; i++)
      for (int j = 0; j < 3; j++)
        sum += kernel[i][j] * image[r + i][c + j];
    best = Math.max(best, sum);
  }
}
System.out.println(best);
```

Start `best` at `Integer.MIN_VALUE`, not 0: with negative kernel values, every output could be below zero. This is **O(rows × cols × 9)** time.
