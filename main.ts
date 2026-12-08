// The AI's Secret Diary: One Brutally Honest Line.
//
// The diary line is a log entry only the machine keeping the
// keystroke record could write: the boss asks it to confirm an
// all-night shift, and it answers from its own timestamp — the
// last keystroke was 17:04. The closing clause names what the
// machine just did to the lie: it gave it a timestamp.
//
// Revision history: v1 counted 187 thank-yous against a recording
// light. V2 moves to the keystroke log, which is more literally a
// diary (Day 187, 23:58), keeps the boss explicit through the
// request to confirm, and lands on the machine's own act of
// checking rather than on a correlation alone.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Day 187, 23:58: he asked me to confirm he worked all night — I checked: his last keystroke was 17:04, so the lie now has a timestamp.";

// Gate: UTF-8 text of 1-280 characters, not only white space.
const charCount = [...sentence].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`Sentence must be 1-280 characters, got ${charCount}`);
}
if (sentence.trim().length === 0) {
  throw new Error("Sentence must not be whitespace only");
}
if (sentence !== sentence.trim()) {
  throw new Error("Sentence must not carry leading or trailing space");
}
if (sentence.includes("\n")) {
  throw new Error("Sentence must be a single line");
}

// One single sentence: exactly one full stop, at the end. The line
// carries no abbreviations or decimals (23:58 and 17:04 use colons),
// so a plain count is exact.
const fullStops = [...sentence].filter((c) => c === ".").length;
if (fullStops !== 1 || !sentence.endsWith(".")) {
  throw new Error(`Sentence must be one sentence ending in a full stop, got ${fullStops} full stops`);
}
if (/[?!]/.test(sentence)) {
  throw new Error("Sentence must stay flat and deadpan: no question or exclamation mark");
}

// The diary frame is explicit: a dated, timestamped log entry
// about the boss, kept by the machine he asked to confirm.
if (!sentence.startsWith("Day 187, 23:58: he asked me to confirm")) {
  throw new Error("Sentence must open on the diary timestamp and the boss's request");
}
if (!sentence.includes("he worked all night")) {
  throw new Error("Sentence must keep the all-night claim being checked");
}

// Machine-eyed specificity: only the system holding the keystroke
// record could answer with the exact last-keystroke time.
if (!sentence.includes("I checked: his last keystroke was 17:04")) {
  throw new Error("Sentence must keep the 17:04 last-keystroke evidence");
}

// The punch lands on the last words: checking turned the lie into
// a timestamped record.
if (!sentence.endsWith("so the lie now has a timestamp.")) {
  throw new Error("Sentence must end on the lie gaining a timestamp");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence, "utf8");
