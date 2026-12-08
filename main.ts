import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `LOCK(verbatim):"Milo:small orange tabby,cream chest,3 stripes,green eyes,nicked left ear,teal scarf.Round lantern,bamboo ribs,amber core.2D storybook,ink outline,teal-grey rain,amber accent.No text/humans/extras."
PROMPT [LOCK]Scene:[]Action:[1 verb]Cam:[shot+move]Light:[]Neg:"no morph,extra limbs,colour shift,new props"
TOOLS:Flux16:9 seed4217+Milo3-pose ref;Kling img2vid5s24fps motion4/10 seed4217;upscale2x;S1 LUT.
CHAIN:lock1st+last frame;S(n)last=S(n+1)1st;glow dark>dim>flicker>steady>full.
FLOW:approve ref>keyframe/scene>animate approved>reject drift(stripes/eyes/scarf/ribs);regen same seed,never reword LOCK.
SOUND stems fixed:rain-18dB,piano72bpm C,hum220Hz-30dB rises w/glow;voiceless,same mew S2+S5;0.5s fade.
S1 wide rainy alley dusk,shakes rain,push-in.S2 puddle CU,nose-taps dim lantern,mew.S3 tracking carries it under awnings.S4 gust,curls round lantern,flame steadies.S5 porch wide,full glow,rain eases,sleeps,pull-out.
QC0/2.5/5s:stripes3,teal scarf,round lantern.`;

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) throw new Error(`gate: length ${chars} outside 1..1000`);
  if (text.trim().length === 0) throw new Error("gate: whitespace only");
  // UTF-8 round-trip check
  if (Buffer.from(text, "utf8").toString("utf8") !== text) throw new Error("gate: not valid UTF-8 text");
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== entry) throw new Error("read-back mismatch: output is not byte-identical");
validate(back);
console.log(`OK wrote ${outPath} chars=${[...back].length} bytes=${Buffer.byteLength(back, "utf8")}`);
