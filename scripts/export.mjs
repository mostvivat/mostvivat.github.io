import { copyFile, readdir, writeFile } from "node:fs/promises";
import { join, sep } from "node:path";

// Next 16.5 on Windows can write prefetch payloads using directory separators
// where the client requests dots. Normalize only these generated assets.
const output = "out";
if (process.platform === "win32") {
  for (const file of await readdir(output, { recursive: true })) {
    const parts = file.split(sep);
    const start = parts.findIndex(name => name.startsWith("__next."));
    if (start < 0 || start === parts.length - 1 || !file.endsWith(".txt")) continue;
    const flat = join(output, ...parts.slice(0, start), parts.slice(start).join("."));
    await copyFile(join(output, file), flat);
  }
}
await writeFile(join(output, ".nojekyll"), "");
