import type { SpeciesDefinition } from "@its-not-rocket-science/ananke/species";

import { GIANT_ARCHETYPE } from "./archetype.js";
import { GIANT_BODY_PLAN } from "./bodyplan.js";

export const GIANT_SPECIES: SpeciesDefinition = {
  id: "giant",
  name: "Giant",
  description: "Massive humanoid extrapolated with allometric limits rather than simple isometric upscaling.",
  archetype: GIANT_ARCHETYPE,
  bodyPlan: GIANT_BODY_PLAN,
  lore: "Giants trade absolute force for worsening structural margins, using square-cube-law pressure as the cap on believable durability.",
};
