// Scene-Locked: The Milo Animation Formula
// Writes the studio-usable animation formula to <output>/entry.txt.
// Node >= 22, no external dependencies, no network access.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `MILO — SCENE-LOCKED ANIMATION FORMULA
LOCK (paste verbatim in every scene prompt): "Milo, orange tabby cat, amber eyes, white chest patch, striped tail tip, brass bell collar; flat-ink 2D storybook, warm amber + teal, soft rain glow."
WORKFLOW: 1) Bible: 1 sheet, 1 palette, 1 sound bed. 2) Keyframe per scene = LOCK + scene line. 3) Animate 4s clips, fixed seed. 4) QC frames vs sheet; re-roll drift. 5) Cut on rain beats.
TOOLS: image gen (seed-locked, 16:9); video gen (4s, 24fps, motion 3/10); editor; DAW: rain loop -18dB, lantern hum 220Hz sine -24dB, piano 72BPM, one motif.
CAMERA/LIGHT: eye-level slow push-in; cool rain key + warm lantern fill, same ratio.
SCENES: 1 Rainy street — Milo shelters under awning, bell jingles. 2 Alley — lantern flickers on, hum swells. 3 Chase — low tracking shot at puddle level, rain -12dB, lightning flash 5600K. 4 Rooftop — lantern glow warms palette. 5 Home — lantern lit, hum fades, piano resolves.
RULE: never edit LOCK; change only the scene line.`;

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, FORMULA, "utf8");
  console.log(`Wrote ${outPath} (${FORMULA.length} characters)`);
}

main();
