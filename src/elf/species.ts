import { q, to } from "@its-not-rocket-science/ananke";
import type { SpeciesDefinition } from "@its-not-rocket-science/ananke/species";
import { buildSkillMap } from "../../node_modules/@its-not-rocket-science/ananke/dist/src/sim/skills.js";

import { ELF_ARCHETYPE } from "./archetype.js";
import { ELF_BODY_PLAN } from "./bodyplan.js";

export const ELF_SPECIES: SpeciesDefinition = {
  id: "elf",
  name: "Elf",
  description: "Tall, gracile humanoid with exceptional senses, dexterity, and endurance.",
  archetype: ELF_ARCHETYPE,
  bodyPlan: ELF_BODY_PLAN,
  physiology: {
    bmrMultiplier: q(0.85),
    naturalInsulation_m2KW: 0.03,
  },
  skillAptitudes: buildSkillMap({
    athleticism: { fatigueRateMul: q(0.9) },
    rangedCombat: { dispersionMul: q(0.92) },
    stealth: { dispersionMul: q(0.94) },
    tactics: { hitTimingOffset_s: to.s(-0.03) },
  }),
  lore: "Built from endurance-runner anthropometry: lighter frame, longer stride, high visual acuity, and efficient sustained output rather than brute-force collision tolerance.",
};
