# Rows, columns and the extra numbers

The trick is to keep the checksums apart from the data. Read each row's `C` values into the grid and the next number into a separate `rowSum` array. The last line goes into `colSum`. Then check every row, and every column, against its checksum.

```java
Scanner in = new Scanner(System.in);
int rows = in.nextInt();
int cols = in.nextInt();
int[][] data = new int[rows][cols];
int[] rowSum = new int[rows];
for (int r = 0; r < rows; r++) {
  for (int c = 0; c < cols; c++) data[r][c] = in.nextInt();
  rowSum[r] = in.nextInt();
}
int[] colSum = new int[cols];
for (int c = 0; c < cols; c++) colSum[c] = in.nextInt();

int badRow = -1, badCol = -1;
for (int r = 0; r < rows; r++) {
  int sum = 0;
  for (int c = 0; c < cols; c++) sum += data[r][c];
  if (sum % 256 != rowSum[r]) badRow = r;
}
for (int c = 0; c < cols; c++) {
  int sum = 0;
  for (int r = 0; r < rows; r++) sum += data[r][c];
  if (sum % 256 != colSum[c]) badCol = c;
}
System.out.println((badRow + 1) + " " + (badCol + 1));
```

The second double loop swaps the roles of `r` and `c` to walk down each column. Real systems use the same idea, with stronger checksums, to detect and even repair damaged data. **O(rows × cols)** time.
