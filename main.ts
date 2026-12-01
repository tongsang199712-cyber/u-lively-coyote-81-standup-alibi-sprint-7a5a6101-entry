// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Writes the entry text to /output/entry.txt (gate: UTF-8, 1-180 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My laptop rebooted for an update at 8:58, and the new login screen only accepts my cat's paw print \u2014 which she won't give up until breakfast.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${[...LINE].length} chars to /output/entry.txt`);
