# Rare Words

Before training a [language model](https://en.wikipedia.org/wiki/Language_model), you want to look at the words it will learn from. [Words that appear only once](https://en.wikipedia.org/wiki/Hapax_legomenon) are hard to learn anything from, so it's useful to know how many there are.

The text is messy, so tidy it up first:

- A **word** is a run of letters. Anything that isn't a letter (spaces, commas, full stops, quotes, `!`, `?`, `;`, `:`) separates words.
- Capitals don't matter: `The`, `THE` and `the` are the same word.

Then count two things: how many different words appear exactly once and how many different words there are altogether.

## Input

One line of text.

## Output

Two numbers separated by a space: the words that appear once, then the number of different words.

## Example 1

```text
The cat saw the dog. A dog, a CAT? No!
```

After tidying, the words are:

```text
the cat saw the dog a dog a cat no
```

| Word  | the | cat | saw | dog | a   | no  |
| ----- | --- | --- | --- | --- | --- | --- |
| Count | 2   | 2   | 1   | 2   | 2   | 1   |

There are 6 different words and 2 of them (`saw` and `no`) appear once. The answer is `2 6`.

## Example 2

```text
"Hello," said Bob. HELLO bob!
```

The words are `hello said bob hello bob`. The quote at the start is not a word. `hello` and `bob` appear twice each, so only `said` appears once. The answer is `1 3`.
