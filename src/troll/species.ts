import { q } from "@its-not-rocket-science/ananke";
import type { SpeciesDefinition } from "@its-not-rocket-science/ananke/species";

import { TROLL_ARCHETYPE } from "./archetype.js";
import { TROLL_BODY_PLAN } from "./bodyplan.js";

export const TROLL_SPECIES: SpeciesDefinition = {
  id: "troll",
  name: "Troll",
  description: "Large regenerative brute with a torso-heavy frame, thick hide, and catastrophic fire vulnerability.",
  archetype: TROLL_ARCHETYPE,
  bodyPlan: TROLL_BODY_PLAN,
  innateTraits: ["reinforcedStructure"],
  physiology: { naturalInsulation_m2KW: 0.08 },
  lore: "The troll body plan shifts mass into the torso and upper limbs to better match a gorilla-derived analogue instead of a standard human balance.",
};
