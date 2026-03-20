import { describe, expect, it } from "vitest";

import { TROLL_ARCHETYPE, TROLL_BODY_PLAN, TROLL_SPECIES, generateSpeciesIndividual } from "../src/index.js";
import { expectSpeciesSurvivesTicks } from "./helpers.js";

describe("Troll", () => {
  it("generates without throwing", () => {
    expect(() => generateSpeciesIndividual(TROLL_SPECIES, 42)).not.toThrow();
  });

  it("exports a body plan and archetype", () => {
    expect(TROLL_SPECIES.bodyPlan).toBe(TROLL_BODY_PLAN);
    expect(TROLL_SPECIES.archetype).toBe(TROLL_ARCHETYPE);
  });

  it("survives 200 idle ticks", () => {
    expect(() => expectSpeciesSurvivesTicks(TROLL_SPECIES, 200)).not.toThrow();
  });
});
