import { q } from "@its-not-rocket-science/ananke";
import type { SpeciesDefinition } from "@its-not-rocket-science/ananke/species";

import { HALFLING_ARCHETYPE } from "./archetype.js";
import { HALFLING_BODY_PLAN } from "./bodyplan.js";

export const HALFLING_SPECIES: SpeciesDefinition = {
  id: "halfling",
  name: "Halfling",
  description: "Small, light-footed humanoid with gymnast-like balance, quickness, and composure.",
  archetype: HALFLING_ARCHETYPE,
  bodyPlan: HALFLING_BODY_PLAN,
  physiology: { bmrMultiplier: q(1.1) },
  lore: "Halflings map to compact balance athletes: low body mass, fast reactions, and very stable movement.",
};
