/**
 * registry.ts — Species registry for ananke-fantasy-species
 *
 * Re-exports all 14 built-in species from @its-not-rocket-science/ananke and
 * registers them (plus any extended species) in a name-keyed lookup map.
 *
 * Note: species.ts is compiled into the ananke dist but not re-exported from
 * the package's main index. We import from the internal dist path. This is
 * intentional — species definitions are a Tier 2 / experimental surface.
 */

// The ananke package compiles species.ts into dist/src/species.js but does not
// re-export it from the root index. Import the internal module directly.
import type { SpeciesDefinition } from "@its-not-rocket-science/ananke/dist/src/species.js";
import {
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
} from "@its-not-rocket-science/ananke/dist/src/species.js";

// Re-export built-in species so consumers can import directly from this package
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
};

export type { SpeciesDefinition };

// ── Registry ──────────────────────────────────────────────────────────────────

/**
 * Mutable registry seeded with all 14 built-in ananke species.
 * Extended species are merged in when extended-species.ts initialises.
 */
export const SPECIES_REGISTRY: Map<string, SpeciesDefinition> = new Map(
  ALL_SPECIES.map((s) => [s.id, s]),
);

/**
 * Register a custom or extended species definition.
 * Throws if a species with the same id is already registered, to prevent
 * accidental overwrites of canonical entries.
 */
export function registerSpecies(species: SpeciesDefinition): void {
  if (SPECIES_REGISTRY.has(species.id)) {
    throw new Error(
      `registerSpecies: species id "${species.id}" is already registered. ` +
        `Use a unique id or unregisterSpecies() first.`,
    );
  }
  SPECIES_REGISTRY.set(species.id, species);
}

/**
 * Remove a species from the registry.
 * Silently no-ops if the id is not present.
 */
export function unregisterSpecies(id: string): void {
  SPECIES_REGISTRY.delete(id);
}

/**
 * Look up a species by its id string (e.g. "elf", "skeleton").
 * Returns undefined if no match is found.
 */
export function getSpeciesByName(name: string): SpeciesDefinition | undefined {
  return SPECIES_REGISTRY.get(name);
}

/**
 * Return the ids of all currently registered species in insertion order.
 */
export function listSpecies(): string[] {
  return Array.from(SPECIES_REGISTRY.keys());
}

/**
 * Return all currently registered SpeciesDefinition values in insertion order.
 */
export function listSpeciesDefinitions(): SpeciesDefinition[] {
  return Array.from(SPECIES_REGISTRY.values());
}
