import { describe, expect, it } from "vitest";

import { GIANT_ARCHETYPE, GIANT_BODY_PLAN, GIANT_SPECIES, generateSpeciesIndividual } from "../src/index.js";
import { expectSpeciesSurvivesTicks } from "./helpers.js";

describe("Giant", () => {
  it("generates without throwing", () => {
    expect(() => generateSpeciesIndividual(GIANT_SPECIES, 42)).not.toThrow();
  });

  it("exports a body plan and archetype", () => {
    expect(GIANT_SPECIES.bodyPlan).toBe(GIANT_BODY_PLAN);
    expect(GIANT_SPECIES.archetype).toBe(GIANT_ARCHETYPE);
  });

  it("survives 200 idle ticks", () => {
    expect(() => expectSpeciesSurvivesTicks(GIANT_SPECIES, 200)).not.toThrow();
  });
});
