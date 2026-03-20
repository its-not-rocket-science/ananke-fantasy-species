import { describe, expect, it } from "vitest";

import { HALFLING_ARCHETYPE, HALFLING_BODY_PLAN, HALFLING_SPECIES, generateSpeciesIndividual } from "../src/index.js";
import { expectSpeciesSurvivesTicks } from "./helpers.js";

describe("Halfling", () => {
  it("generates without throwing", () => {
    expect(() => generateSpeciesIndividual(HALFLING_SPECIES, 42)).not.toThrow();
  });

  it("exports a body plan and archetype", () => {
    expect(HALFLING_SPECIES.bodyPlan).toBe(HALFLING_BODY_PLAN);
    expect(HALFLING_SPECIES.archetype).toBe(HALFLING_ARCHETYPE);
  });

  it("survives 200 idle ticks", () => {
    expect(() => expectSpeciesSurvivesTicks(HALFLING_SPECIES, 200)).not.toThrow();
  });
});
