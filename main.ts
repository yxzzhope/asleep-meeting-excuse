// Nobody admits to sleeping in a meeting. The modern excuse is
// technical: the brain, like a browser, can only hold so many tabs
// before one of them freezes. Blaming the buffering is kinder than
// blaming the agenda, and everyone in the room knows exactly which
// tab was loading when the eyes closed.
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_ENTRY_LENGTH = 160;

const line =
  "I wasn't asleep in the meeting — I was buffering; it had more tabs open than my brain.";

// Guard: the entry must be exactly one line.
if (line.includes("\n") || line.includes("\r")) {
  console.error("Entry must not contain a newline.");
  process.exit(1);
}

// Guard: keep the entry within the length limit, so the excuse
// stays a single breath rather than a speech.
if (line.length > MAX_ENTRY_LENGTH) {
  console.error(`Entry must be at most ${MAX_ENTRY_LENGTH} characters.`);
  process.exit(1);
}

console.log(line);

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  (existsSync("/output") ? "/output" : process.cwd());

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
