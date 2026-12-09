import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One line, in the phone's own tired voice: it has watched its owner
// unlock it all day to check nothing at all.
const ENTRY =
  "You unlocked me 96 times today to check absolutely nothing — I'm not a smartphone anymore, I'm an anxiety mirror with a flashlight.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("Round-trip check failed: /output/entry.txt differs from ENTRY");
}
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt (round-trip OK)`);
