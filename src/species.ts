import { generateSpeciesIndividual } from "@its-not-rocket-science/ananke/species";

export { generateSpeciesIndividual };

export * from "./elf/index.js";
export * from "./dwarf/index.js";
export * from "./orc/index.js";
export * from "./halfling/index.js";
export * from "./troll/index.js";
export * from "./goblin/index.js";
export * from "./giant/index.js";
export * from "./historical-battles/index.js";

import { ELF_SPECIES } from "./elf/species.js";
import { DWARF_SPECIES } from "./dwarf/species.js";
import { ORC_SPECIES } from "./orc/species.js";
import { HALFLING_SPECIES } from "./halfling/species.js";
import { TROLL_SPECIES } from "./troll/species.js";
import { GOBLIN_SPECIES } from "./goblin/species.js";
import { GIANT_SPECIES } from "./giant/species.js";

export const FANTASY_SPECIES = [
  ELF_SPECIES,
  DWARF_SPECIES,
  ORC_SPECIES,
  HALFLING_SPECIES,
  TROLL_SPECIES,
  GOBLIN_SPECIES,
  GIANT_SPECIES,
] as const;

export const ALL_SPECIES = FANTASY_SPECIES;
