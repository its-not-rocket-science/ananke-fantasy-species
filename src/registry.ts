import type { SpeciesDefinition } from "@its-not-rocket-science/ananke/species";

import {
  ALL_SPECIES,
  DWARF_SPECIES,
  ELF_SPECIES,
  FANTASY_SPECIES,
  GIANT_SPECIES,
  GOBLIN_SPECIES,
  HALFLING_SPECIES,
  ORC_SPECIES,
  TROLL_SPECIES,
  generateSpeciesIndividual,
} from "./species.js";

export {
  ALL_SPECIES,
  DWARF_SPECIES,
  ELF_SPECIES,
  FANTASY_SPECIES,
  GIANT_SPECIES,
  GOBLIN_SPECIES,
  HALFLING_SPECIES,
  ORC_SPECIES,
  TROLL_SPECIES,
  generateSpeciesIndividual,
};

export type { SpeciesDefinition };

export const SPECIES_REGISTRY: Map<string, SpeciesDefinition> = new Map(
  ALL_SPECIES.map((species) => [species.id, species]),
);

export function registerSpecies(species: SpeciesDefinition): void {
  if (SPECIES_REGISTRY.has(species.id)) {
    throw new Error(
      `registerSpecies: species id "${species.id}" is already registered. Use a unique id or unregisterSpecies() first.`,
    );
  }
  SPECIES_REGISTRY.set(species.id, species);
}

export function unregisterSpecies(id: string): void {
  SPECIES_REGISTRY.delete(id);
}

export function getSpeciesByName(name: string): SpeciesDefinition | undefined {
  return SPECIES_REGISTRY.get(name);
}

export function listSpecies(): string[] {
  return Array.from(SPECIES_REGISTRY.keys());
}

export function listSpeciesDefinitions(): SpeciesDefinition[] {
  return Array.from(SPECIES_REGISTRY.values());
}
