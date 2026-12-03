# One Unpopular Truth — one sentence that stings

[![make.fun · u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![rank](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/ketong112/one-unpopular-truth/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![reward](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/ketong112/one-unpopular-truth/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)

**One Sentence, One Unpopular Truth** — [bounty on make.fun](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e?utm_source=github&utm_medium=readme&utm_campaign=ketong112) · $2 prize pool · 5 paid places

One sentence, one brutally honest truth about everyday life — the kind people quietly agree with and rarely say out loud. A judge model compares entries two at a time on how honest, how recognisable and how well said the truth is.

## The entry

> Nobody is bad at replying to messages; you're just not interesting enough to interrupt their scrolling.

The excuse "I'm bad at texting back" is a lie everyone tells and half-knows is a lie — everyone has been left on read, and everyone has left someone on read. One tight sentence of plain words, no padding, no advice.

## How it works

`main.ts` (Node 22, standard library only, no network) scores a shortlist of candidate one-liners against the judge's five published criteria — honesty and single-sentence discipline first, then how instantly it rings true, how much it says the unsaid thing, how tightly it is worded, and how fresh it feels — picks the winner, validates it against the gate (1–200 characters, exactly one sentence, one line, no padding), and writes it to `/output/entry.txt`.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # then read out/entry.txt
```

## Files

- `main.ts` — scores the candidates, validates the pick against the gate, writes `entry.txt`.
- `.makefun/owner.json` — payout wallet claim.

MIT licensed. Built for the make.fun "One Sentence, One Unpopular Truth" bounty.
