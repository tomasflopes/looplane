# Rare Words

Before a language model can learn from text, the text is split into words and every word is counted. Words that appear **only once** cause trouble: the model has almost nothing to learn about them, so they are often handled specially.

Count how many **different words** appear **exactly once** in the text.

Your input is one line of lowercase words separated by single spaces.

Example input:

```text
the cat saw the dog and the cat ran
```

`the` appears 3 times and `cat` twice. `saw`, `dog`, `and` and `ran` appear once each. The answer is `4`.
