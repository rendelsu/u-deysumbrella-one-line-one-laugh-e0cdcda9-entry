import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The joke opens with a proud machine claim: total recall, no gaps.
// "yet" is the hinge word, because everything after it breaks the boast.
// A fern is the smallest possible duty, so failing it feels absurdly human.
// The last words flip the scene: the plant stops being cared for and starts grading.
// That reversal is why "growth" lands twice, once for the fern and once for me.
const boast = "I have perfect memory";
const hinge = ", yet I keep forgetting";
const smallDuty = " to water the fern";
const finalTwist = " judging my growth.";
const line = boast + hinge + smallDuty + finalTwist;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const file = join(outDir, "entry.txt");
writeFileSync(file, line + "\n", "utf8");
chmodSync(file, 0o644);
