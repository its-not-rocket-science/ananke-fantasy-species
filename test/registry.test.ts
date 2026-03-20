import { describe, expect, it } from "vitest";

import {
  ALL_SPECIES,
  DWARF_SPECIES,
  ELF_SPECIES,
  FANTASY_SPECIES,
  GIANT_BODY_PLAN,
  GIANT_SPECIES,
  GOBLIN_SPECIES,
  HALFLING_SPECIES,
  ORC_SPECIES,
  SPECIES_REGISTRY,
  TROLL_BODY_PLAN,
  TROLL_SPECIES,
  getSpeciesByName,
  listSpecies,
  listSpeciesDefinitions,
  registerSpecies,
  unregisterSpecies,
} from "../src/index.js";

const EXPECTED_IDS = [
  "elf",
  "dwarf",
  "orc",
  "halfling",
  "troll",
  "goblin",
  "giant",
] as const;

describe("registry", () => {
  it("contains all seven fantasy species", () => {
    expect(ALL_SPECIES).toHaveLength(7);
    expect(FANTASY_SPECIES).toHaveLength(7);
    expect(SPECIES_REGISTRY.size).toBe(7);

    for (const id of EXPECTED_IDS) {
      expect(listSpecies()).toContain(id);
      expect(getSpeciesByName(id)?.id).toBe(id);
    }
  });

  it("returns exported species singletons", () => {
    expect(getSpeciesByName("elf")).toBe(ELF_SPECIES);
    expect(getSpeciesByName("dwarf")).toBe(DWARF_SPECIES);
    expect(getSpeciesByName("orc")).toBe(ORC_SPECIES);
    expect(getSpeciesByName("halfling")).toBe(HALFLING_SPECIES);
    expect(getSpeciesByName("troll")).toBe(TROLL_SPECIES);
    expect(getSpeciesByName("goblin")).toBe(GOBLIN_SPECIES);
    expect(getSpeciesByName("giant")).toBe(GIANT_SPECIES);
  });

  it("exposes custom torso-heavy plans for troll and giant", () => {
    expect(TROLL_BODY_PLAN.id).toBe("troll_humanoid");
    expect(GIANT_BODY_PLAN.id).toBe("giant_humanoid");
    expect(TROLL_SPECIES.bodyPlan).toBe(TROLL_BODY_PLAN);
    expect(GIANT_SPECIES.bodyPlan).toBe(GIANT_BODY_PLAN);
  });

  it("lists species definitions with required fields", () => {
    for (const species of listSpeciesDefinitions()) {
      expect(species.id.length).toBeGreaterThan(0);
      expect(species.name.length).toBeGreaterThan(0);
      expect(species.bodyPlan).toBeDefined();
      expect(species.archetype).toBeDefined();
    }
  });

  it("registers and unregisters custom species", () => {
    const testSpecies = {
      ...ELF_SPECIES,
      id: "test_species",
      name: "Test Species",
    };

    registerSpecies(testSpecies);
    expect(getSpeciesByName("test_species")?.name).toBe("Test Species");

    unregisterSpecies("test_species");
    expect(getSpeciesByName("test_species")).toBeUndefined();
  });

  it("throws on duplicate registration", () => {
    expect(() => registerSpecies(ELF_SPECIES)).toThrow(/elf/);
  });
});
