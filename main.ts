// Fridge Raid Breakfast entry: one-pan savory oat-egg scramble bowl.
// Gate: /output/entry.txt UTF-8, 1-1000 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Savory Oat Scramble Bowl — 10 min, 1 pan, ~40g protein, ~$4
Serves 1 hungry student.

Ingredients:
- 3 eggs
- 40g rolled oats (1/2 cup)
- 150g plain yogurt
- 1 slice bread
- 120g frozen mixed veg
- 1 tsp oil, salt, black pepper

Steps:
1. Heat the oil in a pan on medium heat.
2. Add oats + 200ml water. Stir 2 min until thick and creamy, like porridge.
3. Crack in the eggs. Stir 2-3 min so they scramble soft into the oats.
4. Stir in the frozen veg. Cook 2 min until piping hot. Salt + pepper well.
5. Push it aside, toast the bread in the same pan, 1 min per side.
6. Bowl it up, swirl the yogurt on top, extra pepper. Eat now.

Tip: keep stirring for soft, silky eggs — never let them brown. Hot sauce or soy sauce if you have it.

Protein: ~40g per serving. Cost: ~$4. One pan, zero washing-up drama.

Swap: no yogurt? Use milk + a squeeze of lemon. Leftovers keep 2 days in the fridge.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe);
console.log("chars:", [...recipe].length);
