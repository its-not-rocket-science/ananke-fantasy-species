import { validateScenario } from "@its-not-rocket-science/ananke";

import { AGINCOURT_ARCHETYPES, type AgincourtArchetypeId } from "./archetypes.js";
import type { HistoricalBattleEntity, HistoricalBattleScenario } from "./scenario.js";

const VALID_WEAPONS = new Set(["rng_warbow", "wpn_poleaxe", "wpn_longsword"]);
const VALID_ARMOUR = new Set(["arm_mail", "arm_plate"]);
const VALID_ARCHETYPE_IDS = new Set(Object.keys(AGINCOURT_ARCHETYPES) as AgincourtArchetypeId[]);

function countByRole(entities: readonly HistoricalBattleEntity[]): Map<HistoricalBattleEntity["role"], number> {
  const counts = new Map<HistoricalBattleEntity["role"], number>();

  for (const entity of entities) {
    counts.set(entity.role, (counts.get(entity.role) ?? 0) + 1);
  }

  return counts;
}

export function validateHistoricalBattleScenario(scenario: HistoricalBattleScenario): string[] {
  const errors = [...validateScenario(scenario)];

  if (!Number.isFinite(scenario.tractionCoeff) || scenario.tractionCoeff <= 0 || scenario.tractionCoeff > 1) {
    errors.push("scenario.tractionCoeff must be a finite number in the interval (0, 1]");
  }

  if (scenario.tractionCoeff >= 0.9) {
    errors.push("scenario.tractionCoeff should stay below 0.9 to represent Agincourt's mud-churned footing");
  }

  const teamIds = new Set<number>();

  for (const [index, entity] of scenario.entities.entries()) {
    teamIds.add(entity.teamId);

    if (!VALID_ARCHETYPE_IDS.has(entity.archetype)) {
      errors.push(`scenario.entities[${index}].archetype \"${entity.archetype}\" is not a registered Agincourt archetype`);
    }

    if (!VALID_WEAPONS.has(entity.weapon)) {
      errors.push(`scenario.entities[${index}].weapon \"${entity.weapon}\" is not a permitted Agincourt loadout item`);
    }

    if (entity.armour !== undefined && !VALID_ARMOUR.has(entity.armour)) {
      errors.push(`scenario.entities[${index}].armour \"${entity.armour}\" is not a permitted Agincourt armour item`);
    }
  }

  if (teamIds.size !== 2 || !teamIds.has(1) || !teamIds.has(2)) {
    errors.push("scenario must contain exactly two opposing teams with ids 1 and 2");
  }

  const counts = countByRole(scenario.entities);
  const longbowmen = counts.get("longbowman") ?? 0;
  const englishMenAtArms = counts.get("english_man_at_arms") ?? 0;
  const frenchMenAtArms = counts.get("french_man_at_arms") ?? 0;

  if (longbowmen === 0) {
    errors.push("scenario must contain at least one English longbowman");
  }

  if (englishMenAtArms === 0) {
    errors.push("scenario must contain at least one English man-at-arms anchor element");
  }

  if (frenchMenAtArms === 0) {
    errors.push("scenario must contain at least one French man-at-arms assault element");
  }

  if (longbowmen <= englishMenAtArms) {
    errors.push("scenario should field more English longbowmen than English men-at-arms");
  }

  if (frenchMenAtArms <= longbowmen + englishMenAtArms) {
    errors.push("scenario should preserve French numerical superiority over the English line");
  }

  return errors;
}
