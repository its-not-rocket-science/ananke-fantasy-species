import type { BodyPlan } from "#ananke-internals";
import { DamageChannel } from "#ananke-internals";
import { q } from "@its-not-rocket-science/ananke";
import { cloneHumanoidPlan } from "../species-utils.js";

export const TROLL_BODY_PLAN: BodyPlan = cloneHumanoidPlan("troll_humanoid", {
  head: {
    mass_kg: 12000,
    exposureWeight: { [DamageChannel.Kinetic]: q(0.10) },
  },
  torso: {
    mass_kg: 95000,
    exposureWeight: { [DamageChannel.Kinetic]: q(0.56) },
  },
  leftArm: {
    mass_kg: 12000,
    exposureWeight: { [DamageChannel.Kinetic]: q(0.07) },
  },
  rightArm: {
    mass_kg: 12000,
    exposureWeight: { [DamageChannel.Kinetic]: q(0.07) },
  },
  leftLeg: {
    mass_kg: 24500,
    exposureWeight: { [DamageChannel.Kinetic]: q(0.10) },
  },
  rightLeg: {
    mass_kg: 24500,
    exposureWeight: { [DamageChannel.Kinetic]: q(0.10) },
  },
});
