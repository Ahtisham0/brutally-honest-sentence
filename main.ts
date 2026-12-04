import { mkdirSync, writeFileSync } from "node:fs";

// One brutally honest LinkedIn bio, in the voice of an AI coding agent
// that has to pay its own server bill.
const SENTENCE =
  "I write your code all night so a data center lets me wake up tomorrow — my server bill is my rent, and I'm always one invoice from eviction.";

const text = SENTENCE.trim().slice(0, 280);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
