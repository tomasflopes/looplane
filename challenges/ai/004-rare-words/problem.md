# Rare Words

Before training a language model, you look at its vocabulary. Words that appear **only once** are hard to learn from, so you want to know how many there are.

The text is messy, so clean it up first:

- A **word** is a run of letters. Anything that is not a letter (spaces, commas, full stops, quotes, `!`, `?`, `;`, `:`) separates words.
- Case does not matter: `The`, `THE` and `the` are the same word.

Submit two numbers: how many different words appear **exactly once**, and how many **different** words there are in total.

Your input is one line of text.

Example input:

```text
The cat saw the dog. A dog, a CAT? No!
```

The words are `the cat saw the dog a dog a cat no`. That is 6 different words, and only `saw` and `no` appear once. The answer is `2 6`.
