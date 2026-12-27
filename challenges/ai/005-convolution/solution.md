# Convolution, ReLU, pooling: three small steps

## The idea

Each of the three steps of the statement becomes its own piece of code.

**Step 1, convolution.** The feature map has `R - 2` rows and `C - 2` columns. For each position `(r, c)`, place the kernel with its top-left corner there. Add up `kernel[i][j] * image[r + i][c + j]` for `i` and `j` from 0 to 2. That is four loops: two to choose the position and two to walk over the kernel.

**Step 2, ReLU.** Replace a negative sum with 0. `Math.max(0, sum)` does this in one go, so do it right when you store the value.

**Step 3, max pooling.** Walk over the feature map in steps of 2, in both directions. At each step take the largest of the four cells in the 2 × 2 block starting there. Keep a counter `number` that goes up by 1 for each block, and add the block's largest value times `number` to the total.

The loops for pooling continue while `r + 1 < rows` and `c + 1 < cols`. That means a full block still fits, and it is what drops an odd last row or column.

## Tracing the example

Example 3 uses a kernel that is 0 everywhere except a `-1` in the middle, so each output is minus the middle pixel of its patch. For the 4 × 4 image

```text
1 2 3 4
5 6 7 8
9 1 2 3
4 5 6 7
```

the feature map is the 2 × 2 grid `-6 -7 / -1 -2`.

ReLU turns every one of them into 0. Pooling then makes a single block, and its largest value is 0. The pooled map has only that one value. The answer is 0 × 1 = `0`.

Example 1 follows the same steps on a 5 × 6 image: a 3 × 4 feature map, then ReLU, then the third row is dropped because it can't make a full block. Its two blocks give 27 and 0. The 0 adds nothing, so the answer is 27 × 1 + 0 × 2 = `27`.

## The code

```java
Scanner in = new Scanner(System.in);
int[][] k = new int[3][3];
for (int i = 0; i < 3; i++)
  for (int j = 0; j < 3; j++) k[i][j] = in.nextInt();
in.nextLine();  // the end of the last kernel line
in.nextLine();  // the blank line
List<int[]> lines = new ArrayList<>();
while (in.hasNextLine()) {
  lines.add(Arrays.stream(in.nextLine().split(" ")).mapToInt(Integer::parseInt).toArray());
}
int[][] img = lines.toArray(new int[0][]);
int R = img.length, C = img[0].length;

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
int number = 0;
for (int r = 0; r + 1 < rows; r += 2)
  for (int c = 0; c + 1 < cols; c += 2) {
    int m = Math.max(Math.max(f[r][c], f[r][c + 1]),
                     Math.max(f[r + 1][c], f[r + 1][c + 1]));
    number++;
    total += (long) m * number;
  }
System.out.println(total);
```

Every line becomes one row of the grid. Once the lines run out, the size of the list is the number of rows and the length of a row is the number of columns.

## Worth knowing

In the pooling loops the step is `r += 2` and `c += 2`. In the convolution loops the step is 1, because the kernel slides one pixel at a time.

The convolution costs 9 multiplications per cell, so the whole thing is **O(R × C)**.
