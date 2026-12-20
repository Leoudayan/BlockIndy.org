import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The BlockIndy icon as a data URI, for satori, which can't read files itself.
let _icon: Promise<string> | undefined;
export const appIconDataUri = () =>
	(_icon ??= readFile(join(process.cwd(), "public", "logo.png")).then(
		(png) => `data:image/png;base64,${png.toString("base64")}`,
	));
