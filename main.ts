// Madam Moiselle perfume — DIY "inspired by" recipe, revised: tighter wording
// so the full scent profile (all 14 public notes), proportions, maceration
// steps and safety notes fit the 280-character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Madam Moiselle (inspired-by): 30ml alcohol. Top: orange, mandarin, bergamot, orange blossom x2. Heart: Turkish rose, jasmine, ylang ylang, mimosa x2. Base: patchouli, white musk, vanilla, vetiver, tonka, opoponax x1. Age 4 wks, shake, filter. Patch-test; don't ingest; no flame.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
