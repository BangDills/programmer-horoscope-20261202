// Funniest One-Line Programmer Horoscope — writes one line, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Today a merge conflict will resolve itself. Accept the terms, tell no one, and do not question the stars.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), TEXT);
