// Entry program for the make.fun bounty "Boost make.fun's newest posts on X".
//
// The entry itself is up to 4 quote posts on X; this program only hands
// their addresses to the grader. It reads POSTS.json from the repository
// root, checks that it is a JSON object naming 1 to 4 X post addresses,
// all of them well formed, and writes the exact same bytes to
// /output/POSTS.json. It then reads the output back and refuses to finish
// unless the bytes match what it read, so two runs always produce
// identical bytes.
//
// Node 22, standard library only. No network, no clock, no environment
// secrets, no files outside the repository.
//
// Local check (the way the grader runs it):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const POST_ADDRESS = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

const sourcePath = join(BOT_DIR, "POSTS.json");
const targetPath = join(OUTPUT_DIR, "POSTS.json");

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  console.error("POSTS.json is not valid JSON.");
  process.exit(1);
}

if (typeof parsed !== "object" || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be an object with a "posts" array.');
  process.exit(1);
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must name 1 to 4 posts, found ${posts.length}.`);
  process.exit(1);
}

for (const post of posts) {
  if (typeof post !== "string" || !POST_ADDRESS.test(post)) {
    console.error(`POSTS.json holds a post that is not an X post address: ${String(post)}`);
    process.exit(1);
  }
}

if (new Set(posts).size !== posts.length) {
  console.error("POSTS.json names the same post twice.");
  process.exit(1);
}

// One account per entry: every post must be by the same X handle.
const handles = new Set(
  (posts as string[]).map((post) => {
    const match = /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([^/]+)\/status\/\d+$/.exec(post);
    return match ? match[1] : "";
  }),
);
if (handles.size !== 1) {
  console.error("POSTS.json must name posts from one X account only.");
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(targetPath, raw);

const written = readFileSync(targetPath);
if (!written.equals(raw)) {
  console.error("The bytes written to /output/POSTS.json do not match POSTS.json.");
  process.exit(1);
}
