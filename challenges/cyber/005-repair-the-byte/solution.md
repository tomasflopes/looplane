# Parse hex, find the cross, undo the error

## The idea

Everything is easier once the bytes are plain integers. `Integer.parseInt(text, 16)` reads a hexadecimal number, so convert every value and checksum as you read them.

**Finding the damaged cell.** For each row, add up its values and compare `sum % 256` with its checksum. Exactly one row will disagree. Do the same for the columns. The damaged value sits where that row and that column cross.

**Repairing it.** The damaged row's sum is off by some amount, `error = (rowSum - checksum) mod 256`. That is how much too big the damaged value is. Subtract it from the damaged value, and wrap with mod 256 again, to get the original.

Subtraction can go below zero, and Java's `%` can then return a negative number. The pattern `((x % 256) + 256) % 256` always lands between 0 and 255.

At the end, `String.format("%02X", value)` writes the number as two capital hex digits, with a leading zero if needed.

## Tracing the example

Example 1 in decimal:

```text
10 20 30 | 60
40 55 60 | 150
---------
50 70 90
```

- Row 1 sums to 60, which matches. Row 2 sums to 155 and its checksum is 150, so row 2 is wrong. The error is 155 - 150 = 5.
- Columns 1 and 3 match. Column 2 sums to 75 and its checksum is 70, so column 2 is wrong.
- The damaged value is row 2, column 2, currently 55. The original is 55 - 5 = 50, which is `32` in hex.

The answer is `2 2 32`.

## The code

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

## Worth knowing

Example 2 shows the wrap-around. Row 1 sums to 310, and 310 mod 256 = 54, but the checksum is 44. So the error is 10, and the damaged value 110 becomes 100, which is `64`.

Real error-correcting codes, such as the ones in memory chips and QR codes, are built on this same idea of redundancy. The work here is **O(rows × cols)**.
