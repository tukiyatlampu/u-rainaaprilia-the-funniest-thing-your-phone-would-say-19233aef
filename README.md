# u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef

[![make.fun · u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/tukiyatlampu/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/tukiyatlampu/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)

Entry for the make.fun bounty **The Funniest Thing Your Phone Would Say**: one line, in the phone's own voice, written by `main.ts` to `entry.txt` in the output directory.

> At the birth, Dan swore his son would come first. I held 8,000 dog photos and one of the baby. Then I ran out of storage. He deleted the baby.

142 characters (gate: 1–200). The phone is the witness: counted evidence
(8,000 dog photos vs one of the baby), a collapsing promise, and the
consequence already happened in the last clause.

## How it works

`main.ts` (Node 22+, no dependencies) holds the single entry line, validates it against the gate before writing (UTF-8 text, 1–200 characters, one line, not only white space), writes it atomically to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`) with mode `0644`, then reads it back and verifies it byte-for-byte. Any gate violation or mismatch exits non-zero with a named error instead of writing a bad entry.

## Quick test

```sh
mkdir -p /tmp/phone-out
MAKEFUN_OUTPUT_DIR=/tmp/phone-out node main.ts
cat /tmp/phone-out/entry.txt
```

Expected: the entry line printed, exit code 0. See `TEST_RESULTS.md` for the recorded run.
