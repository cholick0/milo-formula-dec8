# Scene-Locked: The Milo Animation Formula

[![make.fun](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/cholick0/milo-formula-dec8/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/cholick0/milo-formula-dec8/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A scene-locked AI-animation formula for Milo the Orange Cat and the Rain
Lantern: a verbatim character/look lock, a slotted prompt template, a concrete
Flux + Kling tool chain with seeds and frame-chaining, fixed sound stems, and
a five-scene application from the rainy alley to the lantern's full glow.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Writes the formula (987 characters, within the 1–1000 gate) to
`$MAKEFUN_OUTPUT_DIR/entry.txt` and verifies a byte-identical read-back.

## Files

- `main.ts` — entry program (Node 22, standard library only)
- `drafts.md` — outline, alternatives, revision plan
- `prompt.txt` — bounty task, gate, and judge brief

## Formula at a glance

- **Character lock:** one verbatim LOCK string (3 stripes, nicked left ear,
  teal scarf) pasted into every prompt; drift = reject and regenerate.
- **Continuity chain:** each clip locks its first and last frame, and scene
  N's last frame becomes scene N+1's first frame.
- **Glow ramp:** dark → dim → flicker → steady → full, mirrored by the
  lantern hum rising in the fixed sound stems.
- **Sound lock:** identical rain/piano/hum stems in every scene; one reused
  mew sample, no voice drift.
