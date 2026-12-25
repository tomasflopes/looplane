# Spam Filter Score

A [spam filter](https://en.wikipedia.org/wiki/Email_filtering) sorted a batch of emails into two piles: `S` for [spam](https://en.wikipedia.org/wiki/Email_spam) and `H` for "ham", which is what people call normal email. Afterwards, someone checked every email by hand and wrote down the correct [label](https://en.wikipedia.org/wiki/Labeled_data).

How many emails did the filter get right? An email counts if the filter's label matches the correct one.

## Input

Two lines of the same length. The first line has the filter's labels and the second has the correct labels, in the same order: the first letter of each line is the first email, the second letter is the second email and so on.

## Output

The number of emails the filter labelled correctly.

## Example

```text
SHHSH
SHSSH
```

Comparing letter by letter, emails 1, 2, 4 and 5 match and email 3 doesn't. The answer is `4`.
