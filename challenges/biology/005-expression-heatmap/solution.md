# Three passes over the grid

## The idea

Take the three questions as three separate passes over the grid.

**Winners, column by column.** For each sample, scan the genes from the first and keep the gene with the largest value, replacing it only when a value is **strictly** larger. That keeps the lowest gene number on a tie. Add 1 to that gene's entry in a `wins` array.

**Distinct winners and the top gene.** After all the samples, go through `wins`. Every gene with at least 1 win adds to the count of distinct winners. The top gene is the one with the most wins, found by replacing only on a strictly larger count.

**Outliers, row by row.** For each gene, add up its row. A value is an outlier when `value * samples > 2 * rowSum`. This is the same as `value > 2 × average` but with no division, so there are no fractions.

## Tracing the example

Example 1.

| Sample | Column   | Winner |
| ------ | -------- | ------ |
| 1      | 10, 3, 5 | gene 1 |
| 2      | 2, 9, 5  | gene 2 |
| 3      | 4, 9, 1  | gene 2 |
| 4      | 4, 3, 20 | gene 3 |

The `wins` array is `1 2 1`, so there are 3 different winners and gene 2 is the top gene.

| Gene | Row total | Limit `2 × total` | Values × 4     | Outliers                   |
| ---- | --------- | ----------------- | -------------- | -------------------------- |
| 1    | 20        | 40                | 40, 8, 16, 16  | 0 (40 is not more than 40) |
| 2    | 24        | 48                | 12, 36, 36, 12 | 0                          |
| 3    | 31        | 62                | 20, 20, 4, 80  | 1                          |

The answer is 3 × 2 × 1 = `6`.

## The code

```java
Scanner in = new Scanner(System.in);
List<int[]> lines = new ArrayList<>();
while (in.hasNextLine()) {
  lines.add(Arrays.stream(in.nextLine().split(" ")).mapToInt(Integer::parseInt).toArray());
}
int[][] level = lines.toArray(new int[0][]);
int genes = level.length, samples = level[0].length;

int[] wins = new int[genes];
for (int s = 0; s < samples; s++) {
  int best = 0;
  for (int g = 1; g < genes; g++) {
    if (level[g][s] > level[best][s]) best = g;
  }
  wins[best]++;
}

int distinct = 0, top = 0;
for (int g = 0; g < genes; g++) {
  if (wins[g] > 0) distinct++;
  if (wins[g] > wins[top]) top = g;
}

int outliers = 0;
for (int g = 0; g < genes; g++) {
  long sum = 0;
  for (int s = 0; s < samples; s++) sum += level[g][s];
  for (int s = 0; s < samples; s++) {
    if ((long) level[g][s] * samples > 2 * sum) outliers++;
  }
}
System.out.println(distinct * (top + 1) * outliers);
```

Every line becomes one row of the grid. Once the lines run out, the size of the list is the number of rows and the length of a row is the number of columns.

## Worth knowing

The comparison for an outlier is `>` and not `>=`: a value that is exactly twice the average, like the 10 in gene 1, is not counted.

The program makes three passes over the grid, so it takes **O(genes × samples)**.
