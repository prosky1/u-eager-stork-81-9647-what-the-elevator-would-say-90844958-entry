import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "You press 'close' like you don't know them. I know. I always know.";

// Guard: the sealed gate wants UTF-8 text of 1..120 characters, not only
// white space. Fail loudly here rather than write an entry it would refuse.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line must be 1..120 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });

// Write exactly the line — no trailing newline, so the byte count the
// leaderboard shows is the line itself.
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", flag: "w" });
