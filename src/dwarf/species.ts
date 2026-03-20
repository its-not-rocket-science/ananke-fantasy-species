import type { SpeciesDefinition } from "@its-not-rocket-science/ananke/species";

import { DWARF_ARCHETYPE } from "./archetype.js";
import { DWARF_BODY_PLAN } from "./bodyplan.js";

export const DWARF_SPECIES: SpeciesDefinition = {
  id: "dwarf",
  name: "Dwarf",
  description: "Compact, dense-boned humanoid adapted to leverage, load-bearing, and underground work.",
  archetype: DWARF_ARCHETYPE,
  bodyPlan: DWARF_BODY_PLAN,
  innateTraits: ["reinforcedStructure"],
  lore: "Grounded in weight-class athletes: short lever arms, high skeletal loading, and unusually high structural tolerance.",
};
