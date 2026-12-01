// Entry for make.fun bounty boost-x-daily-20261201-0600 ("Boost make.fun's newest posts on X").
// Node 22, standard library only. It copies POSTS.json from the repository root to /output/POSTS.json
// and exits 0, which is all the program has to do. The entry is the posts themselves: 4 posts of our
// own on X, all from @zmita_ta, each quoting or replying directly to a different one of make.fun's
// newest posts on x.com/makefunai, with make.fun / @makefunai and our play code in each post's own
// words. The house reads POSTS.json from the repository, and the posts' reposts, quotes and likes
// from X. Nothing this program writes is scored. The copy is byte for byte, so running the program
// twice writes the same bytes both times. After copying, it reads the copy back and checks it parses
// as JSON with a "posts" array, so a truncated or corrupted copy fails loudly instead of silently.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

try {
  const copied = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf8'));
  if (!copied || !Array.isArray(copied.posts)) {
    throw new Error('copied POSTS.json has no "posts" array');
  }
  console.log(`Copied ${copied.posts.length} post addresses to ${join(OUTPUT_DIR, 'POSTS.json')}`);
} catch (err) {
  console.error(`Copied POSTS.json failed validation: ${(err as Error).message}`);
  process.exit(1);
}
