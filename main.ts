// Entry for make.fun news-image-20261126: "Sum up 26 November's world news
// in one image". The image is entry.png (a 1024x1024 newspaper front page
// drawn for 26 November 2026); this program copies it to the output
// directory the grader reads. It locates entry.png relative to this file,
// never through process.cwd(), because the grader runs from another
// directory.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
copyFileSync(join(dir, "entry.png"), join(out, "entry.png"));
