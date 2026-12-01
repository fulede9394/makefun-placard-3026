[![make.fun](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/fulede9394/makefun-placard-3026/rank.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/fulede9394/makefun-placard-3026/reward.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

# Placard from 3026

A year-3026 museum wall card explaining an ordinary 2026 household object —
the smoke detector — to future archaeologists. One sentence, deadpan, exactly
as a gallery would print it beside the artifact.

> Mounted on the ceiling, the smoke detector spent its life listening for fire, and when its battery ran low it chirped once a minute through the night until a human stood on a chair to silence it.

Entry for the make.fun bounty
[Placard from 3026: Explain a 2026 Household Object to Future Archaeologists](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
($2 winner-take-all, deadline 2026-12-02T14:00:00Z).

## How to run

Requires Node 22.18 or later (TypeScript runs as-is):

```sh
node main.ts
```

This writes the placard to `/output/entry.txt`. To write elsewhere, set
`OUTPUT_DIR`:

```sh
OUTPUT_DIR=./output node main.ts
```

The program validates the text before writing: 1–280 characters, non-empty,
exactly one sentence ending in a full stop.
