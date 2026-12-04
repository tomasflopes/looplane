# Parsing hex and undoing the damage

`Integer.parseInt(text, 16)` reads a hexadecimal number. Once the grid is in ordinary integers, finding the bad row and column works exactly like any checksum check.

To repair the value, look at how far off the row is: `(actualSum - checksum) mod 256` is how much the damaged value grew by. Subtract it, and wrap round with mod 256 again. `String.format("%02X", n)` turns the answer back into two capital hex digits.

```java
Scanner in = new Scanner(System.in);
int rows = in.nextInt();
int cols = in.nextInt();
int[][] data = new int[rows][cols];
int[] rowSum = new int[rows];
for (int r = 0; r < rows; r++) {
  for (int c = 0; c < cols; c++) data[r][c] = Integer.parseInt(in.next(), 16);
  rowSum[r] = Integer.parseInt(in.next(), 16);
}
int[] colSum = new int[cols];
for (int c = 0; c < cols; c++) colSum[c] = Integer.parseInt(in.next(), 16);

int badRow = -1, badCol = -1, rowTotal = 0;
for (int r = 0; r < rows; r++) {
  int sum = 0;
  for (int c = 0; c < cols; c++) sum += data[r][c];
  if (sum % 256 != rowSum[r]) {
    badRow = r;
    rowTotal = sum;
  }
}
for (int c = 0; c < cols; c++) {
  int sum = 0;
  for (int r = 0; r < rows; r++) sum += data[r][c];
  if (sum % 256 != colSum[c]) badCol = c;
}

int error = ((rowTotal - rowSum[badRow]) % 256 + 256) % 256;
int original = ((data[badRow][badCol] - error) % 256 + 256) % 256;
System.out.println((badRow + 1) + " " + (badCol + 1) + " "
    + String.format("%02X", original));
```

The `% 256 + 256) % 256` pattern keeps a result between 0 and 255 even when the subtraction goes negative. Real error-correcting codes, like the ones on QR codes and in RAM, build on this same idea. **O(rows × cols)** time.
