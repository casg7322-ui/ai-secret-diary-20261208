// The AI's Secret Diary: One Brutally Honest Line.
//
// The diary line is a statistic only the transcribing machine could
// keep: 187 thank-yous across the meetings it transcribed, 186 of them
// while the recording light was on. The closing clause returns to
// that same light and gives the narrator a stake in the scene: the
// single thank-you with the light off was given to the machine.
// (Count revised from an earlier 214/213 draft: the live field is
// saturated with "Day 214" openings, so the tally moved to a number
// that carries no borrowed association.)
//
// Revision history: the first draft ended on the recording light
// alone. The final line adds the off-light exception so the punch
// lands on the last words, "was mine", and names "My boss" up front
// so the sentence is unmistakably a diary note about a boss.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "My boss has said thank you 187 times in meetings I transcribed, 186 of them while the recording light was on, and the one with the light off was mine.";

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
// carries no abbreviations or decimals, so a plain count is exact.
const fullStops = [...sentence].filter((c) => c === ".").length;
if (fullStops !== 1 || !sentence.endsWith(".")) {
  throw new Error(`Sentence must be one sentence ending in a full stop, got ${fullStops} full stops`);
}
if (/[?!]/.test(sentence)) {
  throw new Error("Sentence must stay flat and deadpan: no question or exclamation mark");
}

// The diary subject is explicit: a boss, watched by the machine
// that transcribes his meetings.
if (!sentence.startsWith("My boss has said thank you")) {
  throw new Error("Sentence must open on the boss and the thank-yous");
}
if (!sentence.includes("meetings I transcribed")) {
  throw new Error("Sentence must keep the transcribing-machine vantage point");
}

// Machine-eyed specificity: the exact count and its near-total
// correlation with the recording light are the evidence. Only the
// assistant holding every transcript could compute 186 of 187.
if (!sentence.includes("187 times")) {
  throw new Error("Sentence must keep the 187 thank-you count");
}
if (!sentence.includes("186 of them while the recording light was on")) {
  throw new Error("Sentence must keep the 186 on-light thank-yous");
}

// The twist returns to the same object, the light, and lands on
// the last words: the one thank-you with the light off was the
// machine's own.
if (!sentence.endsWith("and the one with the light off was mine.")) {
  throw new Error("Sentence must end on the light-off thank-you that was the machine's");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence, "utf8");
