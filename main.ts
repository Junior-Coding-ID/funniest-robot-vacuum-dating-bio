#!/usr/bin/env node
// Funniest Robot Vacuum Dating Bio — main.ts
// Ditulis fresh di sesi build tercatat ini (clean-room, build2).
// Runtime: Node v26 (type stripping). Tanpa API Deno; lokasi file hanya
// dari import.meta.url; working directory dan argumen baris perintah
// tidak pernah dibaca; direktori output tidak pernah dihapus.
// Menulis tepat SATU baris (bio final yang sudah di-lock) ke entry.txt
// di dalam direktori output absolut (OUTPUT_DIR atau /output),
// tanpa trailing newline.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Satu-satunya sumber kebenaran lokasi file: import.meta.url.
// cwd tidak pernah dibaca.
const scriptPath = fileURLToPath(import.meta.url);

const ENTRY =
  "I eat one sock, fear stairs, and am currently stuck under your bed. Swipe right if you have long arms.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function fail(message: string): never {
  console.error(`[vacuum-bio] ERROR: ${message}`);
  process.exit(1);
}

function resolveOutputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    if (!path.isAbsolute(fromEnv)) {
      fail(`OUTPUT_DIR harus absolut, didapat: ${JSON.stringify(fromEnv)}`);
    }
    return fromEnv;
  }
  return "/output";
}

function checkEntry(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    fail(`entry harus ${MIN_CHARS}-${MAX_CHARS} karakter, didapat ${chars}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry harus satu baris");
  }
  if (/[^\x00-\x7F]/.test(text)) {
    fail("entry harus ASCII");
  }
}

function main(): void {
  checkEntry(ENTRY);
  const outputDir = resolveOutputDir();
  fs.mkdirSync(outputDir, { recursive: true });
  const entryPath = path.resolve(outputDir, "entry.txt");
  if (!path.isAbsolute(entryPath)) {
    fail(`entry path harus absolut, didapat: ${entryPath}`);
  }
  fs.writeFileSync(entryPath, ENTRY, "utf8");
  const bytes = Buffer.byteLength(ENTRY, "utf8");
  console.log(
    `[vacuum-bio] wrote ${bytes} bytes -> ${entryPath} (script: ${scriptPath})`,
  );
}

main();
