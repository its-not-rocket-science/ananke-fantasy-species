import { q } from "@its-not-rocket-science/ananke";
import type { Entity } from "#ananke-internals";
import { defaultAction } from "#ananke-internals";
import { defaultCondition } from "#ananke-internals";
import { defaultInjury } from "#ananke-internals";
import { defaultIntent } from "#ananke-internals";
import { stepWorld } from "#ananke-internals";
import { segmentIds } from "#ananke-internals";
import { v3 } from "#ananke-internals";
import type { WorldState } from "#ananke-internals";
import type { KernelContext } from "#ananke-internals";
import type { SpeciesDefinition } from "@its-not-rocket-science/ananke/species";

import { generateSpeciesIndividual } from "../src/species.js";

export function createEntityFromSpecies(species: SpeciesDefinition, seed = 42): Entity {
  const spec = generateSpeciesIndividual(species, seed);
  const bodyPlan = spec.bodyPlan ?? species.bodyPlan;

  if (!bodyPlan) {
    throw new Error(`Species ${species.id} is missing a body plan.`);
  }

  const entity: Entity = {
    id: 1,
    teamId: 1,
    attributes: spec.attributes,
    energy: {
      reserveEnergy_J: spec.attributes.performance.reserveEnergy_J,
      fatigue: q(0),
    },
    loadout: { items: [...spec.naturalWeapons] },
    traits: [...spec.innateTraits],
    bodyPlan,
    position_m: v3(0, 0, 0),
    velocity_mps: v3(0, 0, 0),
    intent: defaultIntent(),
    action: defaultAction(),
    condition: defaultCondition(),
    injury: defaultInjury(segmentIds(bodyPlan)),
    grapple: { holdingTargetId: 0, heldByIds: [], gripQ: q(0), position: "standing" },
  };

  if (spec.physiology !== undefined) {
    entity.physiology = spec.physiology;
  }
  if (spec.innateCapabilities.length > 0) {
    entity.capabilitySources = [...spec.innateCapabilities];
  }
  if (spec.skillAptitudes !== undefined) {
    entity.skills = spec.skillAptitudes;
  }

  return entity;
}

export function createWorldFromEntity(entity: Entity): WorldState {
  return {
    tick: 0,
    seed: 1234,
    entities: [entity],
  };
}

export function defaultKernelContext(): KernelContext {
  return { tractionCoeff: q(1) };
}

export function expectSpeciesSurvivesTicks(species: SpeciesDefinition, ticks = 200): void {
  const world = createWorldFromEntity(createEntityFromSpecies(species));
  const ctx = defaultKernelContext();

  for (let i = 0; i < ticks; i += 1) {
    stepWorld(world, new Map(), ctx);
  }
}
