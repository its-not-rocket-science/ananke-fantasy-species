import { describe, expect, it } from "vitest";

import { DWARF_ARCHETYPE, DWARF_BODY_PLAN, DWARF_SPECIES, generateSpeciesIndividual } from "../src/index.js";
import { expectSpeciesSurvivesTicks } from "./helpers.js";

describe("Dwarf", () => {
  it("generates without throwing", () => {
    expect(() => generateSpeciesIndividual(DWARF_SPECIES, 42)).not.toThrow();
  });

  it("exports a body plan and archetype", () => {
    expect(DWARF_SPECIES.bodyPlan).toBe(DWARF_BODY_PLAN);
    expect(DWARF_SPECIES.archetype).toBe(DWARF_ARCHETYPE);
  });

  it("survives 200 idle ticks", () => {
    expect(() => expectSpeciesSurvivesTicks(DWARF_SPECIES, 200)).not.toThrow();
  });
});
