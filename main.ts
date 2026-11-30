// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
// The entry is the X posts themselves: up to 4 of your own posts on X, each quoting
// or directly replying to a different one of make.fun's newest posts on
// x.com/makefunai, all from one public account. This program only hands the list
// of those posts to the grader: it copies the repository's POSTS.json into the
// output directory and exits 0. It reads nothing from the network, needs no
// secrets, and nothing it writes is scored — the house reads POSTS.json from the
// repository and the posts' reposts, quotes and likes from X.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

const source = join(botDir, "POSTS.json");
const target = join(outputDir, "POSTS.json");

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`cannot copy POSTS.json from ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
