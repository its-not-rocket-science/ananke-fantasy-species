import { q } from "@its-not-rocket-science/ananke";
import type { SpeciesDefinition } from "@its-not-rocket-science/ananke/species";

import { ORC_ARCHETYPE } from "./archetype.js";
import { ORC_BODY_PLAN } from "./bodyplan.js";

export const ORC_SPECIES: SpeciesDefinition = {
  id: "orc",
  name: "Orc",
  description: "Large, aggressive humanoid with strongman-like force production and elevated metabolic demand.",
  archetype: ORC_ARCHETYPE,
  bodyPlan: ORC_BODY_PLAN,
  physiology: { bmrMultiplier: q(1.15) },
  lore: "Orcs extrapolate from very large strength athletes: heavy lean mass, high burst output, and costly maintenance.",
};
