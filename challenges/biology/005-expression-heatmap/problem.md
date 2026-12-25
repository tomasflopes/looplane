# Expression Heatmap

A [**gene expression**](https://en.wikipedia.org/wiki/Gene_expression) experiment measures how active each [gene](https://en.wikipedia.org/wiki/Gene) is in several [tissue](https://en.wikipedia.org/wiki/Tissue_%28biology%29) samples. The results form a grid: each row is a gene and each column is a sample, so the number in row `g`, column `s` is how active gene `g` was in sample `s`. Genes and samples are numbered from 1.

The biologists ask three questions:

1. **The winner of each sample.** In every sample (every column), the gene with the highest activity is its **winner**. If several genes tie, the one with the lowest number wins. How many **different** genes win at least one sample?
2. **The top gene.** Which gene wins the most samples? If several genes win the same number, pick the lowest gene number.
3. [**Outliers.**](https://en.wikipedia.org/wiki/Outlier) A cell is an **outlier** if its activity is strictly more than **twice the average** of its gene's row. Count all the outlier cells in the grid.

To avoid fractions, the outlier test can be written as `value × samples > 2 × (the row's total)`.

## Input

The first line has the number of genes and the number of samples. Each line after that is one gene's row.

## Output

Three numbers separated by spaces: the number of different winners, the top gene, and the number of outliers.

## Example 1

```text
3 4
10 2 4 4
3 9 9 3
5 5 1 20
```

Winners per sample: sample 1 is won by gene 1 (10), sample 2 by gene 2 (9), sample 3 by gene 2 (9) and sample 4 by gene 3 (20). So 3 different genes win, and gene 2 is the top gene with 2 wins.

Outliers: gene 1 has total 20, so a value must satisfy `value × 4 > 40`. The 10 gives exactly 40, which is not more. Gene 2 has total 24, so the limit is `> 48`, and its largest value 9 gives 36. Gene 3 has total 31 and a limit of `> 62`: the 20 gives 80, so it is an outlier, and the 5s give 20. That's 1 outlier. The answer is `3 2 1`.

## Example 2

```text
2 2
1 1
1 1
```

Every sample is tied, so gene 1 wins both. One gene wins, it is gene 1, and no cell is more than twice its row's average. The answer is `1 1 0`.
