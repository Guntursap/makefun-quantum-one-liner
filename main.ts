// Quantum One-Liner Sprint
// make.fun entry — writes the line to stdout and to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// Gate: the scorer accepts exactly one line, max 280 UTF-8 characters.
const LINE =
  "Schrödinger's cat just filed a bug report: the box is both open and closed, and the fix is both shipped and not shipped.";

const text = LINE.endsWith("\n") ? LINE : LINE + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
// Entry is one line: no extra output, no setup, no explanation.
