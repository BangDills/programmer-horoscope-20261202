// Funniest One-Line Programmer Horoscope — writes one line, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Today a merge conflict will resolve itself. Accept the terms, tell no one, and let the stars believe they helped.";
const MAX_LEN = 159;

if (HOROSCOPE.length < 1 || HOROSCOPE.length > MAX_LEN) {
  throw new Error(`horoscope must be 1..${MAX_LEN} characters, got ${HOROSCOPE.length}`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), HOROSCOPE);
