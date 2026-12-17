# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![Rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/qolbyadha14/json-cleanup-sprint/rank.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![Reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/qolbyadha14/json-cleanup-sprint/reward.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

A deterministic, standard-library-only Node.js program (no
network, no random, no clock, no model call) that writes the
entry — a 974-character JavaScript program — to
`/output/entry.txt`.

The entry program reads a JSON array of objects from stdin,
keeps the first record for each `id` in one O(n) Map pass,
sorts the survivors by ascending numeric `id` with an exact
comparison (never subtraction, so large safe-integer and
negative ids order correctly), and writes the resulting JSON
array to stdout with every field preserved. An empty array
prints `[]`.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set).
