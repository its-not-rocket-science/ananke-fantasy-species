import { describe, expect, it } from "vitest";

import { ORC_ARCHETYPE, ORC_BODY_PLAN, ORC_SPECIES, generateSpeciesIndividual } from "../src/index.js";
import { expectSpeciesSurvivesTicks } from "./helpers.js";

describe("Orc", () => {
  it("generates without throwing", () => {
    expect(() => generateSpeciesIndividual(ORC_SPECIES, 42)).not.toThrow();
  });

  it("exports a body plan and archetype", () => {
    expect(ORC_SPECIES.bodyPlan).toBe(ORC_BODY_PLAN);
    expect(ORC_SPECIES.archetype).toBe(ORC_ARCHETYPE);
  });

  it("survives 200 idle ticks", () => {
    expect(() => expectSpeciesSurvivesTicks(ORC_SPECIES, 200)).not.toThrow();
  });
});
