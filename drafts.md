# Drafts — Scene-Locked: The Milo Animation Formula

Gate: entry.txt must be UTF-8, 1–1000 characters, not only whitespace.
Judge order: (1) scene-by-scene formula on-story, (2) character lock,
(3) sound lock, (4) concrete workflow/tools/settings, (5) visual quality.

## Outline chosen
1. LOCK block — verbatim character + lantern + look description pasted into
   every prompt (drift prevention starts with never paraphrasing).
2. PROMPT template with slots: scene, one-verb action, camera, light, negative.
3. TOOLS with numbers: Flux keyframes 16:9 seed 4217 + 3-pose ref sheet;
   Kling image-to-video 5s/24fps/motion 4/10, same seed, first+last frame lock.
4. FLOW: approve ref → keyframe per scene → animate approved only → reject drift.
5. SOUND stems fixed across scenes: rain level, piano tempo/key, lantern hum
   frequency/level, one reused mew sample, fixed crossfade.
6. SCENES S1–S5: rainy alley → puddle discovery → carrying under awnings →
   gust/protection → porch glow, rain easing; camera move named per scene.
7. QC checkpoints at 0/2.5/5s with countable checks (3 stripes, teal scarf…).

## Alternatives considered
- A: Long prose studio bible (1,735 chars) — rejected: fails the 1000-char gate.
- B: Prompt-only list of five scene prompts — rejected: no workflow/settings,
  loses criterion 4 and gives no drift-repair rule.
- C: Telegraphic locked formula (chosen) — every line carries a lock, a number,
  or a scene beat; fits the gate with all five criteria visibly covered.

## Revision plan (genuine, after first test)
Add frame-chaining (scene N last frame seeds scene N+1 first frame) and a
lantern glow ramp (dim → flicker → steady → full) so continuity is mechanical,
not hoped for; trim redundant words to stay under the gate.
