// One Emoji, One Dream Vacation — one emoji for a dream
// vacation. make.fun entry for
// u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35.
// Writes the emoji, one line, to /output/entry.txt.
//
// The emoji is 🪐 (ringed planet): the dream vacation is in
// orbit, around Saturn. A single generic emoji like 🏖️ or ✈️
// would be submitted by many accounts — the duplicate trap
// that killed the One Emoji entry this week. The ringed planet
// is specific and unusual: a vacation nobody else is taking.

import * as fs from "node:fs";

const emoji = "🪐";

const MAX = 8;

if (emoji.length < 1 || emoji.length > MAX) {
  throw new Error(`emoji must be 1-${MAX} characters; got ${emoji.length}`);
}
if (emoji.includes("\n") || emoji.trim().length === 0) {
  throw new Error("emoji must be a single non-blank line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", emoji, "utf8");
console.log(`wrote /output/entry.txt (${emoji.length} characters)`);
console.log(emoji);
