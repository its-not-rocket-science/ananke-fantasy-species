/**
 * @its-not-rocket-science/ananke-fantasy-species
 *
 * Public API surface. Import from this package root to access:
 *   - All 14 built-in ananke species (re-exported for convenience)
 *   - Extended stub species: SKELETON, ZOMBIE, STONE_GOLEM, PIXIE
 *   - Registry API: getSpeciesByName(), listSpecies(), registerSpecies()
 *   - generateSpeciesIndividual() factory (re-exported from ananke)
 */

// Registry + built-in re-exports (side-effect free; extended species register
// themselves when extended-species.ts is imported below).
export {
  ELF_SPECIES,
  DWARF_SPECIES,
  HALFLING_SPECIES,
  ORC_SPECIES,
  OGRE_SPECIES,
  GOBLIN_SPECIES,
  TROLL_SPECIES,
  VULCAN_SPECIES,
  KLINGON_SPECIES,
  ROMULAN_SPECIES,
  DRAGON_SPECIES,
  CENTAUR_SPECIES,
  SATYR_SPECIES,
  HEECHEE_SPECIES,
  ALL_SPECIES,
  generateSpeciesIndividual,
  SPECIES_REGISTRY,
  getSpeciesByName,
  listSpecies,
  listSpeciesDefinitions,
  registerSpecies,
  unregisterSpecies,
} from "./registry.js";

export type { SpeciesDefinition } from "./registry.js";

// Extended species — importing this module triggers self-registration into
// SPECIES_REGISTRY. Named exports provided for direct destructuring.
export {
  SKELETON_SPECIES,
  ZOMBIE_SPECIES,
  STONE_GOLEM_SPECIES,
  PIXIE_SPECIES,
} from "./extended-species.js";
