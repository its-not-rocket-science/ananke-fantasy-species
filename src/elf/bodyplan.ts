import type { BodyPlan } from "#ananke-internals";
import { DamageChannel } from "#ananke-internals";
import { q } from "@its-not-rocket-science/ananke";

import { cloneHumanoidPlan } from "../species-utils.js";

export const ELF_BODY_PLAN: BodyPlan = cloneHumanoidPlan("elf_humanoid", {
  head: {
    mass_kg: 4800,
    exposureWeight: {
      [DamageChannel.Kinetic]: q(0.13),
      [DamageChannel.Thermal]: q(0.19),
    },
    tags: ["head", "shield-small-cover", "keen-senses"],
  },
  torso: {
    mass_kg: 32000,
    exposureWeight: {
      [DamageChannel.Kinetic]: q(0.46),
      [DamageChannel.Thermal]: q(0.25),
      [DamageChannel.Radiation]: q(0.48),
      [DamageChannel.Chemical]: q(0.32),
    },
  },
  leftArm: {
    mass_kg: 3200,
    exposureWeight: {
      [DamageChannel.Kinetic]: q(0.09),
      [DamageChannel.Thermal]: q(0.15),
    },
    tags: ["arm", "shield-small-cover", "fine-manipulation"],
  },
  rightArm: {
    mass_kg: 3200,
    exposureWeight: {
      [DamageChannel.Kinetic]: q(0.09),
      [DamageChannel.Thermal]: q(0.15),
    },
    tags: ["arm", "shield-small-cover", "fine-manipulation"],
  },
  leftLeg: {
    mass_kg: 9400,
    exposureWeight: {
      [DamageChannel.Kinetic]: q(0.115),
      [DamageChannel.Thermal]: q(0.13),
    },
    tags: ["leg", "stride-optimized"],
  },
  rightLeg: {
    mass_kg: 9400,
    exposureWeight: {
      [DamageChannel.Kinetic]: q(0.115),
      [DamageChannel.Thermal]: q(0.13),
    },
    tags: ["leg", "stride-optimized"],
  },
});
