import { describe, expect, it } from "vitest";

import { GOBLIN_ARCHETYPE, GOBLIN_BODY_PLAN, GOBLIN_SPECIES, generateSpeciesIndividual } from "../src/index.js";
import { expectSpeciesSurvivesTicks } from "./helpers.js";

describe("Goblin", () => {
  it("generates without throwing", () => {
    expect(() => generateSpeciesIndividual(GOBLIN_SPECIES, 42)).not.toThrow();
  });

  it("exports a body plan and archetype", () => {
    expect(GOBLIN_SPECIES.bodyPlan).toBe(GOBLIN_BODY_PLAN);
    expect(GOBLIN_SPECIES.archetype).toBe(GOBLIN_ARCHETYPE);
  });

  it("survives 200 idle ticks", () => {
    expect(() => expectSpeciesSurvivesTicks(GOBLIN_SPECIES, 200)).not.toThrow();
  });
});
