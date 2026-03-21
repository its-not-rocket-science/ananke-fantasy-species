import { describe, expect, it } from "vitest";

import { ELF_ARCHETYPE, ELF_BODY_PLAN, ELF_SPECIES, generateSpeciesIndividual } from "../src/index.js";
import { expectSpeciesSurvivesTicks } from "./helpers.js";

describe("Elf", () => {
  it("generates without throwing", () => {
    expect(() => generateSpeciesIndividual(ELF_SPECIES, 42)).not.toThrow();
  });

  it("exports a body plan and archetype", () => {
    expect(ELF_SPECIES.bodyPlan).toBe(ELF_BODY_PLAN);
    expect(ELF_SPECIES.archetype).toBe(ELF_ARCHETYPE);
  });

  it("uses a custom body plan whose nominal mass matches the archetype baseline", () => {
    const totalMass = ELF_BODY_PLAN.segments.reduce((sum, segment) => sum + segment.mass_kg, 0);

    expect(ELF_BODY_PLAN.id).toBe("elf_humanoid");
    expect(totalMass).toBe(ELF_ARCHETYPE.mass_kg);
  });

  it("survives 200 idle ticks", () => {
    expect(() => expectSpeciesSurvivesTicks(ELF_SPECIES, 200)).not.toThrow();
  });
});
