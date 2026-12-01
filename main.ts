// Placard from 3026 — a year-3026 museum wall card for a 2026 smoke detector.
// Written from scratch for the make.fun bounty
// u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Everything the placard needs lives in this one config object, so the
// wording, the gate and the output location can each change in one place.
const placardConfig = {
  // The gallery label itself: one sentence, deadpan, exactly as printed.
  placardText:
    "Mounted on the ceiling, the smoke detector spent its life listening for fire, and when its battery ran low it chirped once a minute through the night until a human stood on a chair to silence it.",
  outputDir: process.env.OUTPUT_DIR ?? "/output",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 280,
};

// Checks the label against the competition gate before anything is written:
// non-empty, within the character limit, and a single sentence — one
// terminal full stop and no other sentence-ending punctuation anywhere.
function validate(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < placardConfig.minChars) {
    throw new Error("placard is empty");
  }
  if (trimmed.length > placardConfig.maxChars) {
    throw new Error(
      `placard is ${trimmed.length} characters, over the ${placardConfig.maxChars} limit`,
    );
  }
  const sentenceEnders = trimmed.match(/[.!?]/g) ?? [];
  if (sentenceEnders.length !== 1 || !trimmed.endsWith(".")) {
    throw new Error("placard must be exactly one sentence ending in a full stop");
  }
  // A wall card is one line of gallery copy: no line breaks may sneak in.
  if (/\n/.test(trimmed)) {
    throw new Error("placard must be a single line of text");
  }
  return trimmed;
}

function writePlacard(): void {
  const checked = validate(placardConfig.placardText);
  // Create the output folder if it is missing; never remove it — the
  // grader mounts it, so only its contents are ours to write.
  mkdirSync(placardConfig.outputDir, { recursive: true });
  const target = join(placardConfig.outputDir, placardConfig.fileName);
  writeFileSync(target, checked, "utf8");
  console.log(`wrote ${target} (${checked.length} characters)`);
}

writePlacard();
