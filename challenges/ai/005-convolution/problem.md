# Image Convolution

A convolutional neural network looks at an image in three steps. You will run all three on a grayscale image.

**1. Convolution.** Place the 3 × 3 **kernel** on top of a 3 × 3 patch of the image, multiply each pair of overlapping numbers and add up the 9 products. Do this for every position where the kernel fits completely inside the image. An image with `R` rows and `C` columns gives a **feature map** of `R − 2` rows and `C − 2` columns.

**2. ReLU.** Replace every negative number in the feature map with 0.

**3. Max pooling.** Cut the feature map into 2 × 2 blocks, starting at the top-left corner, and keep only the largest number of each block. If the feature map has an odd number of rows or columns, the **last row or column is dropped**: it never forms a full block.

Submit two numbers: the **sum** of the pooled map, and how many of its cells are **0**.

Your input starts with the kernel on 3 lines. Then comes a line with `R` and `C`, then the image, one row per line.

Example input:

```text
1 0 -1
1 0 -1
1 0 -1
5 6
9 9 0 0 5 5
9 9 0 0 5 5
9 9 0 0 5 5
1 2 3 4 5 6
0 0 0 9 9 9
```

The feature map has 3 rows and 4 columns. After ReLU it is:

```text
27 27 0 0
16 16 0 0
7 0 0 0
```

Its third row is dropped, which leaves two blocks. Their largest values are 27 and 0. The answer is `27 1`.
