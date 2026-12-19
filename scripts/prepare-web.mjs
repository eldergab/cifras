

import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "www");

const excluded = new Set([
  ".git",
  ".github",
  "node_modules",
  "android",
  "www",
  ".idea",
  ".vscode"
]);

if (
  !existsSync(path.join(root, "index.html")) ||
  !existsSync(path.join(root, "indice.json")) ||
  !existsSync(path.join(root, "sw.js"))
) {
  throw new Error("Execute este script na raiz do repositório eldergab/cifras.");
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const entries = await readdir(root, { withFileTypes: true });

for (const entry of entries) {
  if (excluded.has(entry.name)) continue;

  const source = path.join(root, entry.name);
  const destination = path.join(out, entry.name);

  await cp(source, destination, { recursive: true });
}

console.log("Conteúdo web copiado para www/. As pastas de cifras foram incluídas.");
