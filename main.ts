// Boost make.fun's newest posts on X — entry program (Node 22, standard library only, no network).
// Reads POSTS.json at the repository root and writes a summary to /output when available,
// otherwise prints it. The entry itself is the X posts named in POSTS.json.
import { readFileSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const postsPath = join(root, "POSTS.json");
const data = JSON.parse(readFileSync(postsPath, "utf8"));
const posts: string[] = Array.isArray(data.posts) ? data.posts : [];

if (posts.length === 0 || posts.length > 4) {
  throw new Error(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
}
for (const url of posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`Not an X post address: ${url}`);
  }
}

const summary = {
  bounty: "boost-x-daily-20261230-2000",
  bounty_url: "https://make.fun/bounty/boost-x-daily-20261230-2000",
  x_account: "Liqi729",
  posts,
};

const text = JSON.stringify(summary, null, 2) + "\n";
if (existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/summary.json", text);
}
console.log(text);
