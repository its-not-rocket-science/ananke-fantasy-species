/**
 * registry.test.ts — Registry API unit tests
 *
 * Covers: getSpeciesByName(), listSpecies(), registerSpecies(),
 * unregisterSpecies(), all 14 built-in species present, extended stubs valid.
 */

import { describe, it, expect } from "vitest";
import {
  getSpeciesByName,
  listSpecies,
  listSpeciesDefinitions,
  registerSpecies,
  unregisterSpecies,
  SPECIES_REGISTRY,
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
  SKELETON_SPECIES,
  ZOMBIE_SPECIES,
  STONE_GOLEM_SPECIES,
  PIXIE_SPECIES,
} from "../src/index.js";

// ── Built-in species ──────────────────────────────────────────────────────────

const BUILTIN_IDS = [
  "elf", "dwarf", "halfling", "orc", "ogre", "goblin", "troll",
  "vulcan", "klingon", "romulan",
  "dragon", "centaur", "satyr",
  "heechee",
] as const;

describe("Registry — built-in species", () => {
  it("registry contains all 14 built-in species ids", () => {
    const ids = listSpecies();
    for (const id of BUILTIN_IDS) {
      expect(ids).toContain(id);
    }
  });

  it("getSpeciesByName returns the correct SpeciesDefinition for 'elf'", () => {
    const result = getSpeciesByName("elf");
    expect(result).toBeDefined();
    expect(result?.id).toBe("elf");
    expect(result?.name).toBe("Elf");
  });

  it("getSpeciesByName returns the correct species for each built-in id", () => {
    for (const id of BUILTIN_IDS) {
      const species = getSpeciesByName(id);
      expect(species).toBeDefined();
      expect(species?.id).toBe(id);
    }
  });

  it("getSpeciesByName returns undefined for an unknown id", () => {
    expect(getSpeciesByName("unknown_species_xyz")).toBeUndefined();
    expect(getSpeciesByName("")).toBeUndefined();
  });

  it("ELF_SPECIES re-export matches registry entry", () => {
    expect(getSpeciesByName("elf")).toBe(ELF_SPECIES);
  });

  it("DWARF_SPECIES re-export matches registry entry", () => {
    expect(getSpeciesByName("dwarf")).toBe(DWARF_SPECIES);
  });

  it("listSpeciesDefinitions returns SpeciesDefinition objects with required fields", () => {
    const defs = listSpeciesDefinitions();
    for (const def of defs) {
      expect(typeof def.id).toBe("string");
      expect(def.id.length).toBeGreaterThan(0);
      expect(typeof def.name).toBe("string");
      expect(typeof def.description).toBe("string");
      expect(typeof def.archetype).toBe("object");
    }
  });

  it("SPECIES_REGISTRY map has at least 18 entries after extended species load", () => {
    // 14 built-ins + 4 extended stubs = 18
    expect(SPECIES_REGISTRY.size).toBeGreaterThanOrEqual(18);
  });
});

// ── Extended stub species ─────────────────────────────────────────────────────

describe("Registry — extended stub species", () => {
  it("SKELETON_SPECIES has required fields", () => {
    expect(SKELETON_SPECIES.id).toBe("skeleton");
    expect(typeof SKELETON_SPECIES.name).toBe("string");
    expect(typeof SKELETON_SPECIES.description).toBe("string");
    expect(typeof SKELETON_SPECIES.archetype).toBe("object");
  });

  it("ZOMBIE_SPECIES has required fields", () => {
    expect(ZOMBIE_SPECIES.id).toBe("zombie");
    expect(typeof ZOMBIE_SPECIES.archetype).toBe("object");
  });

  it("STONE_GOLEM_SPECIES has required fields", () => {
    expect(STONE_GOLEM_SPECIES.id).toBe("stone_golem");
    expect(typeof STONE_GOLEM_SPECIES.archetype).toBe("object");
  });

  it("PIXIE_SPECIES has required fields", () => {
    expect(PIXIE_SPECIES.id).toBe("pixie");
    expect(typeof PIXIE_SPECIES.archetype).toBe("object");
  });

  it("extended stubs are reachable via getSpeciesByName", () => {
    expect(getSpeciesByName("skeleton")?.id).toBe("skeleton");
    expect(getSpeciesByName("zombie")?.id).toBe("zombie");
    expect(getSpeciesByName("stone_golem")?.id).toBe("stone_golem");
    expect(getSpeciesByName("pixie")?.id).toBe("pixie");
  });

  it("SKELETON coldBlooded physiology flag is set", () => {
    expect(SKELETON_SPECIES.physiology?.coldBlooded).toBe(true);
  });

  it("STONE_GOLEM has very high structureIntegrity (> 1.5 × SCALE.Q)", () => {
    // SCALE.Q = 10_000; structureIntegrity q(2.00) = 20_000
    const si = STONE_GOLEM_SPECIES.archetype.structureIntegrity;
    expect(si).toBeGreaterThan(10_000 * 1.5);
  });
});

// ── registerSpecies / unregisterSpecies ───────────────────────────────────────

describe("Registry — registerSpecies and unregisterSpecies", () => {
  const TEST_ID = "_test_species_unique_xyzzy";

  it("registerSpecies adds a new entry retrievable by getSpeciesByName", () => {
    const testSpecies = {
      ...ELF_SPECIES,
      id: TEST_ID,
      name: "Test Species",
    };
    registerSpecies(testSpecies);
    expect(getSpeciesByName(TEST_ID)?.id).toBe(TEST_ID);
    unregisterSpecies(TEST_ID); // cleanup
  });

  it("registerSpecies throws on duplicate id", () => {
    expect(() => registerSpecies(ELF_SPECIES)).toThrow(/elf/);
  });

  it("unregisterSpecies removes the entry", () => {
    const testSpecies = { ...ELF_SPECIES, id: TEST_ID + "_2", name: "Temp" };
    registerSpecies(testSpecies);
    unregisterSpecies(TEST_ID + "_2");
    expect(getSpeciesByName(TEST_ID + "_2")).toBeUndefined();
  });

  it("unregisterSpecies is a no-op for unknown ids", () => {
    expect(() => unregisterSpecies("does_not_exist_abc")).not.toThrow();
  });
});
