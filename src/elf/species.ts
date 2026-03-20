import { q } from "@its-not-rocket-science/ananke";
import type { SpeciesDefinition } from "@its-not-rocket-science/ananke/species";

import { ELF_ARCHETYPE } from "./archetype.js";
import { ELF_BODY_PLAN } from "./bodyplan.js";

export const ELF_SPECIES: SpeciesDefinition = {
  id: "elf",
  name: "Elf",
  description: "Tall, gracile humanoid with exceptional senses, dexterity, and endurance.",
  archetype: ELF_ARCHETYPE,
  bodyPlan: ELF_BODY_PLAN,
  physiology: { bmrMultiplier: q(0.85) },
  lore: "Built from endurance-runner anthropometry: lighter frame, longer visual horizon, and unusually efficient sustained output.",
};
