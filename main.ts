// Indonesia in One Line — make.fun entry.
// Writes a single 280-characters-or-fewer line promoting Indonesia to
// /output/entry.txt. Deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sunrise over Bromo's smoking crater, rendang still warm from a Padang stove, gamelan drifting across Ubud's rice terraces at dusk — come once, and Indonesia will keep calling you back.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
