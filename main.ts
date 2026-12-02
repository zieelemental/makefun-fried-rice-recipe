// The Seriously Upgraded Fried Rice Recipe
// Writes one complete fried rice recipe to /output/entry.txt.
// Node 22, standard library only. No network, no randomness, no clock:
// the output is fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "SMOKY GARLIC-BUTTER FRIED RICE \u2014 one plain bowl, restaurant wok rice.",
  "",
  "SAUCE: 1 tbsp light soy, 1 tsp dark soy, 1 tsp kecap manis, 1 tsp oyster sauce, 1/2 tsp sesame oil, pinch white pepper.",
  "PAN: 2 cups cold day-old rice, 150 g diced chicken thigh, 2 eggs, 1/2 cup peas+carrot, 4 garlic cloves, 3 spring onions, 1 tbsp butter, 1 tbsp oil.",
  "",
  "1. Heat wok HIGH 2 min till smoking; fry chicken 3 min till browned; remove.",
  "2. Melt butter; fry garlic 30 sec till golden.",
  "3. Push aside; scramble eggs 1 min on MEDIUM-HIGH into ribbons.",
  "4. Add rice, peas, carrot; press flat, leave untouched 1 min for char, toss 2 min on HIGH.",
  "5. Pour sauce round the wok edge, toss 1 min. Return chicken, add spring onions, toss 30 sec.",
  "",
  "VARIATIONS: (1) Prawns + 1 tsp sambal for chicken. (2) Shiitake + 1 tsp miso, veggie.",
  "TIPS: (1) Cold day-old rice only \u2014 fresh rice steams and clumps. (2) Smoking-hot wok + 1 min untouched = smoky wok hei. (3) Sauce round the edge, never pooled \u2014 it caramelises, never soggy.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
