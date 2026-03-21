import { describe, expect, it } from "vitest";
import { stepWorld } from "#ananke-internals";
import { q } from "@its-not-rocket-science/ananke";

import {
  AGINCOURT_ARCHETYPES,
  AGINCOURT_ENGLISH_LONGBOWMAN,
  AGINCOURT_SCENARIO,
  loadHistoricalBattleScenario,
  validateHistoricalBattleScenario,
} from "../src/historical-battles/index.js";

const BATTLE_KERNEL_CONTEXT = { tractionCoeff: q(AGINCOURT_SCENARIO.tractionCoeff) };

describe("Agincourt", () => {
  it("exports named archetypes for each modeled force element", () => {
    expect(AGINCOURT_ARCHETYPES.AGINCOURT_ENGLISH_LONGBOWMAN).toBe(AGINCOURT_ENGLISH_LONGBOWMAN);
    expect(Object.keys(AGINCOURT_ARCHETYPES)).toEqual([
      "AGINCOURT_ENGLISH_LONGBOWMAN",
      "AGINCOURT_ENGLISH_MAN_AT_ARMS",
      "AGINCOURT_FRENCH_MAN_AT_ARMS",
    ]);
  });

  it("validates the scaled battle scenario", () => {
    expect(validateHistoricalBattleScenario(AGINCOURT_SCENARIO)).toEqual([]);
  });

  it("loads into a world with both forces present", () => {
    const world = loadHistoricalBattleScenario(AGINCOURT_SCENARIO);
    const english = world.entities.filter((entity) => entity.teamId === 1);
    const french = world.entities.filter((entity) => entity.teamId === 2);

    expect(world.entities).toHaveLength(66);
    expect(english).toHaveLength(30);
    expect(french).toHaveLength(36);
    expect(world.entities[0]?.id).toBe(1);
    expect(world.entities.at(-1)?.id).toBe(236);
  });

  it("steps the opening battle state without throwing", () => {
    const world = loadHistoricalBattleScenario(AGINCOURT_SCENARIO);

    expect(() => {
      for (let i = 0; i < 20; i += 1) {
        stepWorld(world, new Map(), BATTLE_KERNEL_CONTEXT);
      }
    }).not.toThrow();
  });

  it("rejects scenarios that lose the English archer majority", () => {
    const invalid = {
      ...AGINCOURT_SCENARIO,
      entities: AGINCOURT_SCENARIO.entities.filter((entity) => entity.role !== "longbowman"),
    };

    expect(validateHistoricalBattleScenario(invalid)).toContain(
      "scenario must contain at least one English longbowman",
    );
  });
});
