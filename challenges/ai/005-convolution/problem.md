# Image Convolution

[Neural networks](https://en.wikipedia.org/wiki/Neural_network_%28machine_learning%29) that work with pictures, called [**convolutional neural networks**](https://en.wikipedia.org/wiki/Convolutional_neural_network), look at an image through three simple steps. You'll run all three on a small [grayscale](https://en.wikipedia.org/wiki/Grayscale) image, where each [pixel](https://en.wikipedia.org/wiki/Pixel) is a number for its brightness.

## Step 1: convolution

The network has a small 3 × 3 grid of numbers called a [**kernel**](https://en.wikipedia.org/wiki/Kernel_%28image_processing%29) (or filter). The kernel is placed on top of a 3 × 3 patch of the image. Each kernel number is multiplied by the pixel underneath it and the 9 products are added up. That sum is one number of the output.

Then the kernel slides one pixel to the right and does it again and again, until it reaches the right edge. Then it moves down one row and starts from the left. It only goes where it fits completely inside the image. So an image with `R` rows and `C` columns gives an output of `R − 2` rows and `C − 2` columns. This output is called the [**feature map**](https://developers.google.com/machine-learning/glossary#convolutional-operation).

For example, take this kernel and this patch:

```text
kernel        patch
1  0 -1       9 9 0
1  0 -1       9 9 0
1  0 -1       9 9 0
```

The products are 9, 0 and 0 for each row, so the sum is 9 + 9 + 9 = 27. This particular kernel gives big numbers where the image goes from bright on the left to dark on the right, so it works as an [edge detector](https://en.wikipedia.org/wiki/Edge_detection).

## Step 2: ReLU

Replace every negative number in the feature map with 0. Positive numbers and zeros stay as they are. ([ReLU](https://en.wikipedia.org/wiki/Rectified_linear_unit) stands for "rectified linear unit".)

## Step 3: max pooling

Shrink the feature map by [cutting it into 2 × 2 blocks](https://en.wikipedia.org/wiki/Pooling_layer), starting from the top-left corner and keeping only the largest number in each block. If the feature map has an odd number of rows, the last row doesn't make a full block and is dropped. The same goes for an odd last column.

## What to submit

Number the values of the pooled map 1, 2, 3 and so on, from left to right and top to bottom. The next row carries on where the row above ended. Multiply every value by its number and add up the results.

## Input

The first three lines are the kernel. After a blank line comes the image, one row per line.

## Example 1

```text
1 0 -1
1 0 -1
1 0 -1

9 9 0 0 5 5
9 9 0 0 5 5
9 9 0 0 5 5
1 2 3 4 5 6
0 0 0 9 9 9
```

The image is 5 × 6, so the feature map is 3 × 4. Its top-left number is the 27 worked out above. Doing the same at every position, then applying ReLU, gives:

```text
27 27  0  0
16 16  0  0
 7  0  0  0
```

For instance, the number in row 2, column 3 came out as −12 before ReLU turned it into 0.

The feature map has 3 rows, so the third row is dropped. The remaining 2 × 4 area makes two 2 × 2 blocks:

```text
27 27 | 0 0
16 16 | 0 0
```

Their largest values are 27 and 0, so 27 is number 1 and 0 is number 2. The answer is 27 × 1 + 0 × 2 = `27`.

## Example 2

```text
0 0 0
0 1 0
0 0 0

1 2 3 4
5 6 7 8
9 1 2 3
4 5 6 7
```

This kernel only keeps the middle pixel of each patch, so the feature map is just the inside of the image:

```text
6 7
1 2
```

There's nothing negative. It's one 2 × 2 block and its largest value is 7. The answer is 7 × 1 = `7`.

## Example 3

Same image as example 2, but the middle of the kernel is −1:

```text
0 0 0
0 -1 0
0 0 0

1 2 3 4
5 6 7 8
9 1 2 3
4 5 6 7
```

The feature map is `-6 -7 / -1 -2`. ReLU turns all of it into 0, so the one pooled value is 0. The answer is 0 × 1 = `0`.
