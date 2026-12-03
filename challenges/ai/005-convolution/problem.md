# Image Convolution

Image-recognition models start with an operation called **convolution**. A small grid of numbers, the **kernel**, slides over the image. At every position where the 3 × 3 kernel fits **completely inside** the image, multiply each kernel value by the image value underneath it and add up the nine products. That total is the output for that position.

Compute the output at every position and submit the **largest** one.

Your input starts with the kernel: 3 lines of 3 numbers. Then a line with the number of rows and columns of the image, then the image, one row per line. Image values go from 0 to 9, and kernel values can be negative.

Example input:

```text
1 0 1
0 2 0
1 0 1
3 4
1 2 3 4
5 6 7 8
9 8 7 6
```

The kernel fits in two positions. Over columns 1 to 3, the corners give 1 + 3 + 9 + 7 = 20 and the centre gives 2 × 6 = 12, so the output is 32. Over columns 2 to 4, it is 2 + 4 + 8 + 6 + 2 × 7 = 34. The answer is `34`.
