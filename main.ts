import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I missed that spot because the cat sat on me and now I work for her.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
