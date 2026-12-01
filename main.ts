// Funniest Robot Vacuum Dating Bio — make.fun entry (lock J).
// The program writes one dating-app bio line to /output/entry.txt.
// The sealed scorer reads that file: UTF-8 text, 1 to 160 characters,
// one line, not whitespace only. Runs on Node 22+; the file is plain
// JavaScript syntax inside a .ts wrapper, so no build step is needed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// FINAL LOCK J — 102 characters, 102 bytes UTF-8, one line, ASCII only.
// Parent decision: Gemini's sharpened variant of its own candidate I.
// J beats I 2-0 head-to-head under the RULES.txt criterion order
// (Criterion 2: the brief's "one sock" anchor; "long arms" replaces
// I's two-hop "tall match" inference). ChatGPT's N1 was rejected by
// Gemini: thin Criterion 2 detail (crumbs + dock only) under the
// sequential judging order. The coordinator lock F1 was rejected too:
// its closing line is a verbatim crowd-map trap (#8).
const BIO =
  "I eat one sock, fear stairs, and am currently stuck under your bed. Swipe right if you have long arms.";

function resolveOutDir() {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return fromEnv;
  }
  return "/output";
}

function checkGate(text) {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`gate failed: bio is ${chars} characters, need 1-160`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: bio is whitespace only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate failed: bio must be a single line");
  }
  if (text.split("\n").length !== 1) {
    throw new Error("gate failed: bio must be exactly one line");
  }
  if (text.endsWith("\n")) {
    throw new Error("gate failed: bio must not end with a newline");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) > 127) {
      throw new Error("gate failed: bio must be ASCII");
    }
  }
}

function main() {
  checkGate(BIO);
  const dir = resolveOutDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, BIO, "utf8");
  const chars = [...BIO].length;
  const bytes = Buffer.byteLength(BIO, "utf8");
  console.log(`wrote ${target} (${chars} chars, ${bytes} bytes)`);
}

main();
