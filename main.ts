// Entry program for the make.fun X-boost bounty of 18 Dec 2026
// (boost-x-daily-20261218-2000).
//
// The entry itself is the list of X posts in POSTS.json: four quote posts
// by @bangdemarwan12, each answering a different @makefunai pool post —
// Kevin Middleton's FootballGPT for soccer coaches, its 19,000 sign-up
// follow-up, the Nimvo CSV-to-JSON cleaner challenge, and the ZenMode
// outreach numbers-game challenge.
//
// This program validates that list and copies POSTS.json into the output
// directory, byte for byte, so the house reads exactly what was entered.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const raw = readFileSync(sourcePath, "utf8");

const parsed: unknown = JSON.parse(raw);
if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
  throw new Error("POSTS.json must be an object with a posts list");
}

const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must name between 1 and 4 posts");
}

const postPattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const handles = new Set<string>();
const ids = new Set<string>();
for (const post of posts) {
  const match = typeof post === "string" ? postPattern.exec(post) : null;
  if (match === null) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
  handles.add(match[1].toLowerCase());
  if (ids.has(match[2])) {
    throw new Error(`post named twice: ${post}`);
  }
  ids.add(match[2]);
}
if (handles.size !== 1) {
  throw new Error("all posts must come from one X account");
}

// The optional details array, when present, must describe the same posts
// in the same order, each quoting a different @makefunai pool post.
const details = (parsed as { details?: unknown }).details;
if (details !== undefined) {
  if (!Array.isArray(details) || details.length !== posts.length) {
    throw new Error("details must describe every listed post");
  }
  const quoted = new Set<string>();
  details.forEach((detail, index) => {
    const entry = detail as { post?: unknown; quotes?: unknown };
    if (entry.post !== posts[index]) {
      throw new Error(`details[${index}] does not match posts[${index}]`);
    }
    const quoteMatch =
      typeof entry.quotes === "string" ? postPattern.exec(entry.quotes) : null;
    if (quoteMatch === null || quoteMatch[1].toLowerCase() !== "makefunai") {
      throw new Error(`details[${index}] must quote a @makefunai post`);
    }
    if (quoted.has(quoteMatch[2])) {
      throw new Error("two posts answer the same pool post");
    }
    quoted.add(quoteMatch[2]);
  });
}

mkdirSync(outputDir, { recursive: true });
const destinationPath = join(outputDir, "POSTS.json");
copyFileSync(sourcePath, destinationPath);

// Read the copy back and require it to match the source byte for byte,
// so a partial or altered write fails here instead of at grading.
const sourceBytes = readFileSync(sourcePath);
const copiedBytes = readFileSync(destinationPath);
if (!sourceBytes.equals(copiedBytes)) {
  throw new Error("copied POSTS.json differs from the source");
}

console.log(
  `validated ${posts.length} posts from @${[...handles][0]}, ` +
    `POSTS.json copied byte-for-byte to ${outputDir}`,
);
