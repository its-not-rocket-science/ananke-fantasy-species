import type { SpeciesDefinition } from "@its-not-rocket-science/ananke/species";

import { GOBLIN_ARCHETYPE } from "./archetype.js";
import { GOBLIN_BODY_PLAN } from "./bodyplan.js";

export const GOBLIN_SPECIES: SpeciesDefinition = {
  id: "goblin",
  name: "Goblin",
  description: "Small, scrappy humanoid with very fast reflexes, clever hands, and low pain tolerance.",
  archetype: GOBLIN_ARCHETYPE,
  bodyPlan: GOBLIN_BODY_PLAN,
  lore: "Goblins use a chimp-strength analogue at a much smaller mass, then trade away brute force for precision and flighty behaviour.",
};
