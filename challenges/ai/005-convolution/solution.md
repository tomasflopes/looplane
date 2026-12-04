# Three loops, one after the other

Build the feature map with four nested loops: two over the positions and two over the kernel. Apply ReLU with `Math.max(0, sum)` as you store each value. Then walk over the feature map in steps of 2, and stop while a full block still fits. That condition, `r + 1 < rows`, is what drops an odd last row or column.

```java
Scanner in = new Scanner(System.in);
int[][] k = new int[3][3];
for (int i = 0; i < 3; i++)
  for (int j = 0; j < 3; j++) k[i][j] = in.nextInt();
int R = in.nextInt(), C = in.nextInt();
int[][] img = new int[R][C];
for (int i = 0; i < R; i++)
  for (int j = 0; j < C; j++) img[i][j] = in.nextInt();

int rows = R - 2, cols = C - 2;
int[][] f = new int[rows][cols];
for (int r = 0; r < rows; r++)
  for (int c = 0; c < cols; c++) {
    int sum = 0;
    for (int i = 0; i < 3; i++)
      for (int j = 0; j < 3; j++) sum += k[i][j] * img[r + i][c + j];
    f[r][c] = Math.max(0, sum);
  }

long total = 0;
int zeros = 0;
for (int r = 0; r + 1 < rows; r += 2)
  for (int c = 0; c + 1 < cols; c += 2) {
    int m = Math.max(Math.max(f[r][c], f[r][c + 1]),
                     Math.max(f[r + 1][c], f[r + 1][c + 1]));
    total += m;
    if (m == 0) zeros++;
  }
System.out.println(total + " " + zeros);
```

Applying ReLU **before** pooling matters only for counting zeros here, but in a real network the order is fixed, so keep it. The work is **O(R × C)**, with 9 multiplications per cell.
