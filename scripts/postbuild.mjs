// The root layout is shared, so it always writes <html lang="en">; give the Tamil page its own.
import { readFile, writeFile } from "node:fs/promises";

const file = new URL("../out/ta/index.html", import.meta.url);
const html = await readFile(file, "utf8");
const fixed = html.replace('<html lang="en"', '<html lang="ta"');
if (fixed === html) throw new Error("out/ta/index.html: <html lang> not found");
await writeFile(file, fixed);
console.log("out/ta/index.html: lang=ta");
