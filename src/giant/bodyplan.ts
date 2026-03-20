import type { BodyPlan } from "#ananke-internals";
import { DamageChannel } from "#ananke-internals";
import { q } from "@its-not-rocket-science/ananke";
import { cloneHumanoidPlan } from "../species-utils.js";

export const GIANT_BODY_PLAN: BodyPlan = cloneHumanoidPlan("giant_humanoid", {
  head: {
    mass_kg: 28000,
    exposureWeight: { [DamageChannel.Kinetic]: q(0.11) },
  },
  torso: {
    mass_kg: 270000,
    exposureWeight: { [DamageChannel.Kinetic]: q(0.52) },
  },
  leftArm: {
    mass_kg: 32000,
    exposureWeight: { [DamageChannel.Kinetic]: q(0.08) },
  },
  rightArm: {
    mass_kg: 32000,
    exposureWeight: { [DamageChannel.Kinetic]: q(0.08) },
  },
  leftLeg: {
    mass_kg: 69000,
    exposureWeight: { [DamageChannel.Kinetic]: q(0.105) },
  },
  rightLeg: {
    mass_kg: 69000,
    exposureWeight: { [DamageChannel.Kinetic]: q(0.105) },
  },
});
