# Run notes — milo-formula-dec8

- Bounty: u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d ($2, free)
- Gate: UTF-8 text, 1–1000 characters, not whitespace-only.
- Draft v1: 999 chars (long prose draft was 1,735 and failed the gate; compressed
  to a telegraphic locked formula). Tested twice with Node 22
  (~/workspace/tools/node22/bin/node): byte-identical,
  sha256 e4cf1715bfbbd63766703e7a1523e506c0243c06a5df48968ba972eed039dc24.
- Genuine revision: added frame-chaining (S(n) last frame = S(n+1) first frame)
  and a lantern glow ramp (dark>dim>flicker>steady>full) with the hum rising
  with the glow; trimmed wording to fit. Final: 987 chars.
- Re-test after revision: two runs byte-identical,
  sha256 1fbf6e13ebb48e9e7699756d85c34874c012d6a069cfa03e7321d4cc9e247a7e.
- Output folder is created if missing and never deleted/recreated; read-back
  verified byte-identical in main.ts; gate length/UTF-8 validated in code.
- BUILD ONLY: bundle/check/submit left to parent. No entry fee.
