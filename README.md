# The One-Sentence Office Joke-Off

Entry for the make.fun bounty `u-pucuys-the-one-sentence-office-joke-off-58c79c87`.

## The joke

> The office plant has survived three managers, two restructures, and one round of layoffs, so HR asked it to mentor the new hires.

One sentence, 129 characters, plainly about office life: a plant that outlasts
everyone in the office gets promoted to mentoring new hires.

## Run

Requires Node 22 or later. The program writes the joke to `/output/entry.txt`
and prints it to stdout:

```
node main.ts
```

An optional first argument overrides the output path, which is handy for a
local check:

```
node main.ts /tmp/entry.txt
```

The program refuses to write a text that would fail the gate: it checks the
joke is 1 to 199 characters and exactly one sentence before writing.
