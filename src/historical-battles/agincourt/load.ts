import { generateIndividual, q, SCALE } from "@its-not-rocket-science/ananke";
import { ALL_HISTORICAL_MELEE, ALL_HISTORICAL_RANGED } from "../../../node_modules/@its-not-rocket-science/ananke/dist/src/weapons.js";
import { STARTER_ARMOUR, STARTER_ARMOUR_11C, STARTER_WEAPONS } from "../../../node_modules/@its-not-rocket-science/ananke/dist/src/equipment.js";
import { defaultAction, defaultCondition, defaultInjury, defaultIntent, v3 } from "#ananke-internals";
import type { Entity, WorldState } from "#ananke-internals";

import { AGINCOURT_ARCHETYPES } from "./archetypes.js";
import type { HistoricalBattleScenario } from "./scenario.js";
import { validateHistoricalBattleScenario } from "./validation.js";

const ITEM_MAP = new Map(
  [...ALL_HISTORICAL_MELEE, ...ALL_HISTORICAL_RANGED, ...STARTER_WEAPONS, ...STARTER_ARMOUR, ...STARTER_ARMOUR_11C].map(
    (item) => [item.id, item] as const,
  ),
);

export function loadHistoricalBattleScenario(scenario: HistoricalBattleScenario): WorldState {
  const errors = validateHistoricalBattleScenario(scenario);

  if (errors.length > 0) {
    throw new Error(`loadHistoricalBattleScenario: invalid scenario:\n  ${errors.join("\n  ")}`);
  }

  const entities: Entity[] = scenario.entities.map((spec) => {
    const archetype = AGINCOURT_ARCHETYPES[spec.archetype];
    const weapon = ITEM_MAP.get(spec.weapon);

    if (weapon === undefined) {
      throw new Error(`loadHistoricalBattleScenario: unknown weapon \"${spec.weapon}\"`);
    }

    const armour = spec.armour !== undefined ? ITEM_MAP.get(spec.armour) : undefined;

    if (spec.armour !== undefined && armour === undefined) {
      throw new Error(`loadHistoricalBattleScenario: unknown armour \"${spec.armour}\"`);
    }

    const attributes = generateIndividual(spec.id, archetype);

    return {
      id: spec.id,
      teamId: spec.teamId,
      attributes,
      energy: { reserveEnergy_J: attributes.performance.reserveEnergy_J, fatigue: q(0) },
      loadout: { items: armour === undefined ? [weapon] : [weapon, armour] },
      traits: [],
      position_m: v3(Math.round(spec.x_m * SCALE.m), Math.round(spec.y_m * SCALE.m), 0),
      velocity_mps: v3(0, 0, 0),
      intent: defaultIntent(),
      action: defaultAction(),
      condition: defaultCondition(),
      injury: defaultInjury(),
      grapple: { holdingTargetId: 0, heldByIds: [], gripQ: q(0), position: "standing" },
    };
  });

  return {
    tick: 0,
    seed: scenario.seed,
    entities: entities.sort((a, b) => a.id - b.id),
  };
}
