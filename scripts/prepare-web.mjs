import { cp, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "www");
const excluded = new Set([
  ".git", ".github", "node_modules", "android", "www",
  ".idea", ".vscode"
]);

if (!existsSync(path.join(root, "index.html")) ||
    !existsSync(path.join(root, "indice.json")) ||
    !existsSync(path.join(root, "sw.js"))) {
  throw new Error("Execute este script na raiz do repositório eldergab/cifras.");
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

await cp(root, out, {
  recursive: true,
  filter(source) {
    const relative = path.relative(root, source);
    if (!relative) return true;
    const first = relative.split(path.sep)[0];
    return !excluded.has(first);
  }
});

console.log("Conteúdo web copiado para www/. As pastas de cifras foram incluídas.");
