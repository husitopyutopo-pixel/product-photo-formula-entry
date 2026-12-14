// Product photo prompt formula entry.
// Deterministic: no input, no randomness, same text every run.
// Gate: writes UTF-8 text of 1-780 chars to /output/entry.txt.
// Revision: locked the surface/reflection and square crop too,
// so a seller only swaps product and material/color words.
// The example resolves every slot into one shootable scene.
// Trimmed wording to sit comfortably inside the char gate
// while keeping every locked photographic decision.
import { mkdirSync, writeFileSync } from "node:fs";

const text = [
  "FORMULA: Studio e-commerce photo of [product] in [material/color], centered on [background/surface: seamless matte white, faint reflection], lit by [lighting: softbox upper-left, faint fill right, soft shadow beneath], shot at [angle: eye-level, slight 15° three-quarter], [lens: 85mm, f/8, tack-sharp throughout], [style: clean minimal catalog, true color, no props/text/people], square 1:1 crop, wide margins, hero shot.",
  "EXAMPLE: Studio e-commerce photo of a brushed-steel tumbler in matte sage, centered on seamless matte white, faint reflection, lit by softbox upper-left, faint fill right, soft shadow beneath, eye-level slight 15° three-quarter, 85mm f/8 tack-sharp, clean minimal catalog, true color, no props/text/people, square 1:1 crop, wide margins, hero shot.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
