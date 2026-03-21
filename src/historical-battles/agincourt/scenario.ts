import type { AgincourtArchetypeId } from "./archetypes.js";

export interface HistoricalBattleEntity {
  id: number;
  teamId: 1 | 2;
  archetype: AgincourtArchetypeId;
  weapon: "rng_warbow" | "wpn_poleaxe" | "wpn_longsword";
  armour?: "arm_mail" | "arm_plate";
  x_m: number;
  y_m: number;
  role: "longbowman" | "english_man_at_arms" | "french_man_at_arms";
}

export interface HistoricalBattleScenario {
  id: string;
  seed: number;
  maxTicks: number;
  tractionCoeff: number;
  entities: HistoricalBattleEntity[];
}

function buildRank(
  startId: number,
  count: number,
  entityFactory: (id: number, index: number) => HistoricalBattleEntity,
): HistoricalBattleEntity[] {
  return Array.from({ length: count }, (_, index) => entityFactory(startId + index, index));
}

const ENGLISH_LONGBOWMEN = buildRank(1, 24, (id, index) => ({
  id,
  teamId: 1,
  archetype: "AGINCOURT_ENGLISH_LONGBOWMAN",
  weapon: "rng_warbow",
  armour: "arm_mail",
  x_m: 0,
  y_m: -34.5 + index * 3,
  role: "longbowman",
}));

const ENGLISH_MEN_AT_ARMS = buildRank(101, 6, (id, index) => ({
  id,
  teamId: 1,
  archetype: "AGINCOURT_ENGLISH_MAN_AT_ARMS",
  weapon: index < 3 ? "wpn_poleaxe" : "wpn_longsword",
  armour: "arm_plate",
  x_m: 8,
  y_m: -7.5 + index * 3,
  role: "english_man_at_arms",
}));

const FRENCH_MEN_AT_ARMS = buildRank(201, 36, (id, index) => ({
  id,
  teamId: 2,
  archetype: "AGINCOURT_FRENCH_MAN_AT_ARMS",
  weapon: index % 2 === 0 ? "wpn_poleaxe" : "wpn_longsword",
  armour: "arm_plate",
  x_m: 110,
  y_m: -52.5 + index * 3,
  role: "french_man_at_arms",
}));

export const AGINCOURT_SCENARIO: HistoricalBattleScenario = {
  id: "agincourt_1415_scaled_engagement",
  seed: 14151025,
  maxTicks: 3600,
  tractionCoeff: 0.72,
  entities: [...ENGLISH_LONGBOWMEN, ...ENGLISH_MEN_AT_ARMS, ...FRENCH_MEN_AT_ARMS],
};
