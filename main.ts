// One Word, One Username, One Reward
// Writes our own make.fun username — one word, nothing else —
// to /output/entry.txt for the make.fun competition
// u-rusdyxbt-one-word-one-username-one-reward-1a191fae.
import { mkdirSync, writeFileSync } from "node:fs";

const USERNAME = "nguyenhuong74";
const OUTPUT_PATH = "/output/entry.txt";

// The gate requires UTF-8 text of 1-30 characters, not only whitespace,
// and the judge reads a single word: no spaces, no padding, no gloss.
function validateUsername(word: string): void {
  if (word.length < 1 || word.length > 30) {
    throw new Error(`username must be 1-30 characters, got ${word.length}`);
  }
  if (word.trim().length === 0) {
    throw new Error("username must not be only whitespace");
  }
  if (/\s/.test(word)) {
    throw new Error("username must be a single word with no spaces");
  }
}

validateUsername(USERNAME);

// Write the username as one word plus a single trailing newline.
// A trailing newline is allowed by the task ("one trailing newline is fine").
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, USERNAME + "\n", "utf8");
console.log(`wrote ${USERNAME} to ${OUTPUT_PATH}`);
