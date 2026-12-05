// One-Star Review, Written by the Cat — u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
// Writes the cat's review to /output/entry.txt and prints it to stdout.
// Gate: UTF-8 text, 1-130 characters, about 20 words. Judge weighs:
// unmistakably a cat's WFH verdict first, then the laugh, then feline
// voice, then concrete office detail, then a closing line that lands.
const ENTRY =
  "★☆☆☆☆ I sat on the keyboard to help with the report. He pressed undo. Forty-seven pages. Gone.";

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
