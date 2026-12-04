# Spam Filter Score

A spam filter labelled a batch of emails: `S` for spam and `H` for "ham", the name for a normal email. A person then checked every email by hand and wrote down the correct label.

How many emails did the filter get **right**? An email counts when the filter's label and the correct label are the same.

Your input has two lines of the same length. The first line is the filter's labels and the second is the correct labels, in the same order: the first letter of each line is the first email, and so on.

Example input:

```text
SHHSH
SHSSH
```

The filter got emails 1, 2, 4 and 5 right and email 3 wrong. The answer is `4`.
