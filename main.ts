// Boost-X entry program (Node 22, standard library only).
//
// The entry itself is four quote posts on X, all from @SandMaymay72, each
// quoting a different recent post by @makefunai and carrying the play code
// makefun-buffalo-beaver-lichen. This program does the one mechanical job
// the bounty asks of it: it copies POSTS.json from the repository root into
// the output directory and exits 0. It first reads POSTS.json and checks it
// parses as JSON with a posts array, so a malformed entry fails loudly here
// instead of silently downstream. It writes nothing else, makes no network
// calls, and its output is byte-for-byte identical on every run, so the
// grader's two runs agree.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

const source = join(BOT_DIR, 'POSTS.json');
const target = join(OUTPUT_DIR, 'POSTS.json');

// Validate the entry data before copying: a malformed POSTS.json would
// otherwise be copied silently and fail only downstream in the grader.
const raw = readFileSync(source, 'utf8');
const data = JSON.parse(raw) as unknown;
if (!data || typeof data !== 'object' || !Array.isArray((data as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be an object with a posts array');
  process.exit(1);
}

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`Could not copy POSTS.json from ${source}: ${(err as Error).message}`);
  process.exit(1);
}
