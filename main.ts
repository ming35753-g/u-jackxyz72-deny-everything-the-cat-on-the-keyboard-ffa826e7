// SPDX-License-Identifier: MIT
// Deny Everything: The Cat on the Keyboard — make.fun picture bounty entry.
//
// The picture is a finished 1024x1024 PNG shipped in this repository as
// entry.png. This program's only job is to place it where the grader looks:
// /output/entry.png. Copying fixed bytes is fully deterministic — every run
// writes a byte-identical file, which is exactly what the gate wants
// (a whole PNG, 1024x1024, at most 1 MiB).

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = "/output/entry.png";

// The gate: a whole PNG or JPEG, 1024x1024, at most 1 MiB. Verify the
// shipped picture still satisfies it before copying, so a bad asset swap
// fails loudly here instead of silently scoring Valid = 0.
const MAX_BYTES = 1_048_576;
const EXPECTED = 1024;

if (!existsSync(source)) {
  throw new Error(`missing shipped picture: ${source}`);
}

const bytes = readFileSync(source);
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}

// PNG signature, then the IHDR chunk carries width/height as big-endian
// uint32 at offsets 16 and 20.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!PNG_SIGNATURE.every((byte, i) => bytes[i] === byte)) {
  throw new Error("entry.png is not a PNG");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== EXPECTED || height !== EXPECTED) {
  throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
}

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target} (${width}x${height} PNG, ${bytes.length} bytes)`);
