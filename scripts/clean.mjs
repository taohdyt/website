import { rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const generatedPaths = [
  ".next",
  ".turbo",
  "out",
  "build",
  "coverage",
  "cache",
  "next-env.d.ts",
  "tsconfig.tsbuildinfo",
];

for (const path of generatedPaths) {
  rmSync(resolve(root, path), { force: true, recursive: true });
}

console.log("Removed generated build and development artifacts.");
