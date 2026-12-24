![make.fun](https://make.fun/badge/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e.svg)
![rank](https://make.fun/badge/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e/bai520hei/one-egg-breakfast/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e/bai520hei/one-egg-breakfast/reward.svg)

[make.fun bounty](https://make.fun/bounty/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e)

# One Egg, One Seriously Upgraded Breakfast

A single-line entry for the make.fun contest "One Egg, One Seriously Upgraded Breakfast".

## The line

> Fry the egg in miso butter and baste the white with the foaming butter, then slide it onto toast: salty-sweet, nutty, jammy, restaurant-level in three minutes.

159 characters, plain text, no URLs or hashtags.

## Why it works

One plain egg, one smart addition: miso butter. It does three jobs at once — it seasons the egg (salty, umami depth no plain salt gives), browns into a nutty, almost caramelized sauce as it foams, and, basted over the white while frying, sets the top tender while the yolk stays jammy. No flipping, no extra pan, no garnish hunt. On toast, it eats like a café plate in about three minutes.

## Run

```sh
node main.ts
```

Prints the line above and writes `dossier.json` — containing the entry `title` and `line` — to `$MAKEFUN_OUTPUT_DIR`, or to `/output` when that environment variable is not set. A runtime guard enforces the brief before anything is written: the line must stay under 180 characters with no URLs or hashtags, or the program throws. Node.js standard library only; no dependencies.

## License

MIT — see [LICENSE](LICENSE).
