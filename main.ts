// One line: my cat's name, and why she is called that.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My cat is called Biscuit because the day I found her she was wedged inside a biscuit tin, licking crumbs off her whiskers, and she has raided every tin in the house ever since.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
