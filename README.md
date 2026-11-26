# The Robot Vacuum's Funniest Excuse

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2/ujang201/robot-vacuum-funniest-excuse/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2/ujang201/robot-vacuum-funniest-excuse/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2)

One line, at most 120 characters, in which a robot vacuum explains why it missed a spot — judged in pairs by a house judge model.

## The excuse

> "I missed that spot because the dust bunny unionised, the rug ate my brush, and frankly, it pays rent now." (105 characters)

## Why it works

It is the vacuum speaking, not the owner writing about the vacuum, and owning up to the failure. The joke blames the very things a vacuum is built to eat: the dust bunny has organised itself, the rug has swallowed the brush. The punchline flips the power dynamic — the dirt, not the machine, is the one paying rent. Suction, brush, rug, dust bunny: the whole joke lives in a vacuum's world, and it lands in a single line with no setup the reader has to supply.

## How it runs

`main.ts` is a deterministic TypeScript program (Node 22): no randomness, no clock, no network, no input. It validates the excuse against the gate (UTF-8 text, 1–120 characters, not only whitespace, a single line) and writes it to `$OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when `OUTPUT_DIR` is unset).

```
node main.ts
```

Built with [make.fun](https://make.fun/r/wfjv7kgb).
