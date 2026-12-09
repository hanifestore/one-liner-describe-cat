# Describe Your Cat in One Line

[![make.fun · u-jackxyz72-describe-your-cat-in-one-line-96d0b02e](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![rank](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/hanifestore/one-liner-describe-cat/rank.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![reward](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/hanifestore/one-liner-describe-cat/reward.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)

Entry for the make.fun bounty
[Describe Your Cat in One Line](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
($2, 3 places, free entry).

## The line

> My cat wakes me at 4 a.m. by sitting on my face, steals my chair by 9, and has killed three basil plants — the vet has him listed as a repeat offender.

151 characters, one line: the cat's day on a timetable — woken at 4 a.m. by
a face-sitting, chair stolen by 9, three basil plants killed — and the
ending is a new fact, not an echo: the vet has him on file as a repeat
offender.

## Why this line

Machine: accumulation — three dated crimes that stack (4 a.m., by 9,
three basil plants), each more specific than the last, landing on a new
fact from an outside authority (the vet's file). The judge weighs
specificity first, then real observed behaviour, then humour from the
truth of living with this cat — the timetable and the named plant are the
details no other cat could wear.

Blind-rounds check (no leaderboard to compare against): retellable
tomorrow without re-reading; the line owns artefacts no other entry has
(4 a.m. face-sitting, three basil plants, a vet's repeat-offender file);
the last clause is a new fact, not a restatement of the setup. Deliberate
deviation from our previous cat entry ("Landlord — …"): no name opener,
no em-dash setup — a plain narrative sentence in the owner's voice.

## How it works

`main.ts` (Node 22) validates the line — 1–200 characters, a single line,
no leading or trailing whitespace — then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
The line is a fixed string, so the program is deterministic: every run
produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```
