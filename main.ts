// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Writes the entry text to /output/entry.txt (gate: UTF-8, 1-180 chars).
//
// The line: a concrete, unexpected twist (the login screen now takes only the
// cat's paw print) that lands in one breath, and it is plainly an excuse for
// missing standup — the four things the judge brief weighs, in order.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My laptop rebooted for an update at 8:58, and the new login screen only accepts my cat's paw print \u2014 which she won't give up until breakfast.";

// Fail loudly rather than submit an over-long line: the gate refuses
// anything outside 1-180 characters, so never write it silently.
const chars = [...LINE].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry is ${chars} chars, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
