import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last slice of pizza, left in the box, speaks:
// a witness to the night's crimes — pepperoni thief, dog blamed,
// lid closed — with the punch landing last: the testimony's still warm.
const LINE =
  "I watched who grabbed the last pepperoni and who blamed the dog — the lid closed on me, but my testimony's still warm.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
