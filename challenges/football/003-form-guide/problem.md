# Form Guide

TV pundits like to talk about a team's **form**: the points it took from its **last 10 matches played**. A win is worth 3 points, a draw 1 and a loss 0.

You have a club's results over many seasons as one long string: `W` for a win, `D` for a draw and `L` for a loss. A `-` is a match that was **postponed**. It was never played, so it is skipped: it is not part of any group of 10.

Look at every group of 10 **consecutive played** matches. Submit two numbers: the **best** form and the **worst** form the club ever had.

Your input is one line with the results. There are always at least 10 played matches.

Example input:

```text
WWWDL-LWDWL-DWWW
```

Without the postponed matches, the 14 played matches score `3 3 3 1 0 0 3 1 3 0 1 3 3 3`. The five groups of 10 are worth 17, 15, 15, 15 and 17 points. The answer is `17 15`.
