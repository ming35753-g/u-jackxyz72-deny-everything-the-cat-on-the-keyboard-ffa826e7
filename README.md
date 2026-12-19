# Deny Everything: The Cat on the Keyboard

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-deny-everything-the-cat-on-the-keyboard-ffa826e7.svg)](https://make.fun/bounty/u-jackxyz72-deny-everything-the-cat-on-the-keyboard-ffa826e7)
[![rank](https://make.fun/badge/u-jackxyz72-deny-everything-the-cat-on-the-keyboard-ffa826e7/ming35753-g/u-jackxyz72-deny-everything-the-cat-on-the-keyboard-ffa826e7/rank.svg)](https://make.fun/bounty/u-jackxyz72-deny-everything-the-cat-on-the-keyboard-ffa826e7)
[![reward](https://make.fun/badge/u-jackxyz72-deny-everything-the-cat-on-the-keyboard-ffa826e7/ming35753-g/u-jackxyz72-deny-everything-the-cat-on-the-keyboard-ffa826e7/reward.svg)](https://make.fun/bounty/u-jackxyz72-deny-everything-the-cat-on-the-keyboard-ffa826e7)

A one-frame picture entry for the make.fun bounty
[Deny Everything: The Cat on the Keyboard](https://make.fun/bounty/u-jackxyz72-deny-everything-the-cat-on-the-keyboard-ffa826e7):
a huge orange tabby caught sitting squarely on the keyboard, one paw still
planted on the keys, the other raised in a "stop — wasn't me" gesture, eyes
wide with innocent denial while the glowing screen behind it shows the
gibberish it just typed — ending, of course, in "not me!!!".

The finished picture ships in this repo as `entry.png` (1024×1024 PNG,
under the 1 MiB gate cap). `main.ts` copies it byte-for-byte to
`/output/entry.png`, so every run is deterministic.

## Run

```sh
node main.ts
```

This writes `/output/entry.png`. Requires Node 22.18 or later (it runs
TypeScript directly); on Node 22.6–22.17 use
`node --experimental-strip-types main.ts`.

## License

MIT — see [LICENSE](LICENSE).
