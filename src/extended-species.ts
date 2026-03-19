/**
 * extended-species.ts — Phase 2 extended species stubs
 *
 * These definitions use the SpeciesDefinition interface from ananke.
 * Physiological values are STUBS — marked TODO — and must be calibrated
 * against the ananke validation framework before production use.
 *
 * Conventions (matching ananke species.ts):
 *   - All numeric fields use to.m(), to.kg(), to.N(), to.W(), to.J(), to.s()
 *   - All Q fields use q()
 *   - coldBlooded / ectotherm physiology: stepCoreTemp is skipped by kernel
 *   - naturalInsulation_m2KW: fur/scales/stone equivalent insulation [m²K/W]
 */

import type { SpeciesDefinition } from "@its-not-rocket-science/ananke/dist/src/species.js";
import { q } from "@its-not-rocket-science/ananke";

// The ananke package uses internal to.* helpers. We replicate the SI scale
// factors here for stub values. Must match src/units.ts SCALE exactly.
// When ananke exposes to.* publicly, prefer those helpers instead.
const M    = 10_000; // SCALE.m   — 1 m  stored as 10_000 (0.1 mm resolution)
const KG   = 1_000;  // SCALE.kg  — 1 kg stored as 1_000  (1 g resolution)
const N    = 100;    // SCALE.N   — 1 N  stored as 100    (0.01 N resolution)
const W    = 1;      // SCALE.W   — 1 W  stored as 1      (1 W resolution)
const J    = 1;      // SCALE.J   — 1 J  stored as 1      (1 J resolution)
const S    = 10_000; // SCALE.s   — 1 s  stored as 10_000 (0.1 ms resolution)

// ── Undead: Skeleton ─────────────────────────────────────────────────────────

/**
 * SKELETON — animated osseous construct.
 *
 * TODO (Phase 2 calibration):
 *   - peakForce_N / peakPower_W: no soft tissue → force limited by joint
 *     geometry only; estimate 60–70% of equivalent living mass class.
 *   - reserveEnergy_J: no aerobic metabolism; driven by magical/necromantic
 *     reserve — needs a new physiology field (magicEnergy_J) in a future phase.
 *   - recoveryRate: bones do not self-heal; set to 0 or negligible.
 *   - coldBlooded: true — no thermoregulation; stepCoreTemp kernel skip.
 *   - distressTolerance / shockTolerance: no nervous system pain pathway;
 *     set high but limited by structural failure thresholds.
 */
export const SKELETON_SPECIES: SpeciesDefinition = {
  id:          "skeleton",
  name:        "Skeleton",
  description: "Animated skeleton with no soft tissue. High structural tolerance, no fatigue, no pain.", // TODO: confirm no-fatigue mechanic
  physiology: {
    coldBlooded: true,                   // no thermoregulation
    naturalInsulation_m2KW: 0.0,         // bare bone — no insulation
    bmrMultiplier: q(0.0),               // TODO: replace with magicEnergy model
  },
  archetype: {
    stature_m:   Math.round(1.75 * M),  mass_kg: Math.round(12 * KG),  // dry skeleton ~12 kg
    visionRange_m: Math.round(60 * M),  visionArcDeg: 110,  hearingRange_m: Math.round(20 * M),  // TODO: no ears — model hearing as vibration sensing
    decisionLatency_s: Math.round(0.60 * S),  attentionDepth: 2,  threatHorizon_m: Math.round(20 * M),
    statureVar: q(0.04),  massVar: q(0.08),
    reachVar: q(0.06),  actuatorScaleVar: q(0.12),  structureScaleVar: q(0.10),
    actuatorMassFrac: q(0.00),   actuatorMassVar: q(0.05),  // TODO: no muscle mass fraction
    peakForce_N:    Math.round(900 * N),   peakForceVar:    q(0.22),  // TODO: stub — ligament-limited
    peakPower_W:    Math.round(500 * W),   peakPowerVar:    q(0.24),  // TODO: stub
    continuousPower_W: Math.round(300 * W), continuousPowerVar: q(0.28),  // TODO: no fatigue drain
    reserveEnergy_J:   30_000 * J,         reserveEnergyVar: q(0.20),  // TODO: necromantic energy reserve
    conversionEfficiency: q(0.95),         efficiencyVar: q(0.05),    // TODO: near-perfect for undead
    reactionTime_s: Math.round(0.28 * S),  reactionTimeVar: q(0.24),
    controlQuality: q(0.65),  controlVar: q(0.22),
    stability:      q(0.65),  stabilityVar: q(0.22),
    fineControl:    q(0.50),  fineControlVar: q(0.28),
    surfaceIntegrity:   q(0.40),  surfaceVar:  q(0.12),  // no skin — very fragile surface
    bulkIntegrity:      q(0.50),  bulkVar:     q(0.12),  // no organs — low bulk damage susceptibility
    structureIntegrity: q(1.30),  structVar:   q(0.14),  // dense bone — high structural integrity
    distressTolerance:  q(1.00),  distressVar: q(0.04),  // no pain nervous system
    shockTolerance:     q(0.90),  shockVar:    q(0.06),  // limited by structural threshold
    concussionTolerance: q(1.00), concVar:     q(0.04),  // no brain to concuss
    heatTolerance: q(0.80),  heatVar: q(0.20),  // TODO: fire may destroy joints
    coldTolerance: q(1.00),  coldVar: q(0.04),  // no thermal sensitivity
    fatigueRate:   q(0.05),  fatigueVar: q(0.08),  // TODO: negligible fatigue accumulation
    recoveryRate:  q(0.00),  recoveryVar: q(0.02),  // TODO: no self-repair
    cognition: {
      linguistic:          q(0.15),  // TODO: stub — command execution only
      logicalMathematical: q(0.10),
      spatial:             q(0.50),
      bodilyKinesthetic:   q(0.60),
      musical:             q(0.05),
      interpersonal:       q(0.05),
      intrapersonal:       q(0.05),
      naturalist:          q(0.10),
      interSpecies:        q(0.05),
    },
  },
  lore: "Skeletal undead driven by necromantic animus. No fatigue, no pain, but structurally brittle if joints are severed. TODO: integrate magicEnergy field once Phase N adds supernatural energy reservoir.",
};

// ── Undead: Zombie ────────────────────────────────────────────────────────────

/**
 * ZOMBIE — reanimated corpse with decaying soft tissue.
 *
 * TODO (Phase 2 calibration):
 *   - Soft tissue decay should reduce structural integrity over time.
 *     Consider a stepZombieDecay() function in a later phase.
 *   - Disease transmission mechanic: bites should apply wound_fever or
 *     a new "zombie_plague" DiseaseProfile.
 *   - No aerobic pathway: fatigueRate near zero but no sprint capacity.
 */
export const ZOMBIE_SPECIES: SpeciesDefinition = {
  id:          "zombie",
  name:        "Zombie",
  description: "Reanimated humanoid corpse. Slow, relentless, immune to pain. Bite transmits disease.", // TODO: bite disease mechanic
  physiology: {
    coldBlooded: true,
    naturalInsulation_m2KW: 0.02,   // decaying flesh — minimal insulation
    bmrMultiplier: q(0.0),          // TODO: necromantic energy only
  },
  archetype: {
    stature_m:   Math.round(1.75 * M),  mass_kg: Math.round(75 * KG),
    visionRange_m: Math.round(50 * M),  visionArcDeg: 100,  hearingRange_m: Math.round(30 * M),
    decisionLatency_s: Math.round(1.20 * S),  attentionDepth: 1,  threatHorizon_m: Math.round(15 * M),
    statureVar: q(0.06),  massVar: q(0.16),
    reachVar: q(0.08),  actuatorScaleVar: q(0.18),  structureScaleVar: q(0.16),
    actuatorMassFrac: q(0.30),  actuatorMassVar: q(0.20),  // decayed muscle mass
    peakForce_N:     Math.round(1100 * N),  peakForceVar:    q(0.28),  // TODO: stub — partially decayed
    peakPower_W:     Math.round(500 * W),   peakPowerVar:    q(0.30),
    continuousPower_W: Math.round(500 * W), continuousPowerVar: q(0.30),  // no sprint/recover distinction
    reserveEnergy_J:   20_000 * J,          reserveEnergyVar: q(0.20),   // TODO: necromantic reservoir
    conversionEfficiency: q(0.80),           efficiencyVar: q(0.10),
    reactionTime_s: Math.round(0.80 * S),    reactionTimeVar: q(0.30),
    controlQuality: q(0.45),  controlVar: q(0.26),
    stability:      q(0.55),  stabilityVar: q(0.24),
    fineControl:    q(0.30),  fineControlVar: q(0.30),
    surfaceIntegrity:   q(0.70),  surfaceVar:  q(0.20),  // soft tissue present but decaying
    bulkIntegrity:      q(0.75),  bulkVar:     q(0.18),
    structureIntegrity: q(0.90),  structVar:   q(0.16),
    distressTolerance:  q(1.00),  distressVar: q(0.04),  // no pain
    shockTolerance:     q(0.85),  shockVar:    q(0.08),
    concussionTolerance: q(1.00), concVar:     q(0.04),  // no cognitive function to disrupt
    heatTolerance: q(0.60),  heatVar: q(0.22),  // flesh flammable
    coldTolerance: q(0.95),  coldVar: q(0.06),
    fatigueRate:   q(0.02),  fatigueVar: q(0.06),  // TODO: effectively tireless
    recoveryRate:  q(0.01),  recoveryVar: q(0.04),  // TODO: negligible — flesh does not heal
    cognition: {
      linguistic:          q(0.05),
      logicalMathematical: q(0.05),
      spatial:             q(0.25),
      bodilyKinesthetic:   q(0.40),
      musical:             q(0.02),
      interpersonal:       q(0.02),
      intrapersonal:       q(0.02),
      naturalist:          q(0.15),
      interSpecies:        q(0.02),
    },
  },
  lore: "Shambling undead; driven by predatory instinct rather than intelligence. TODO: add bite-transmission disease hook and stepZombieDecay() for tissue deterioration over campaign time.",
};

// ── Construct: Stone Golem ────────────────────────────────────────────────────

/**
 * STONE_GOLEM — magically animated stone construct.
 *
 * TODO (Phase 2 calibration):
 *   - peakForce_N: stone limb force estimate based on cross-section area and
 *     material compressive strength (~50 MPa granite). Needs cross-section model.
 *   - Immune to disease, poison, bleeding — requires a capability flag rather
 *     than just extreme tolerance values.
 *   - naturalInsulation_m2KW: granite thermal conductivity ~3 W/(m·K); 15 cm
 *     stone shell → R ≈ 0.05 m²K/W — slightly insulating.
 *   - No respiratory system: immune to toxic gas / drowning hazards.
 */
export const STONE_GOLEM_SPECIES: SpeciesDefinition = {
  id:          "stone_golem",
  name:        "Stone Golem",
  description: "Massive animated stone construct. Extraordinary structural durability, very slow movement.", // TODO: add construct capability flags
  physiology: {
    coldBlooded: true,
    naturalInsulation_m2KW: 0.05,  // ~15 cm granite shell; see TODO above
    bmrMultiplier: q(0.0),         // TODO: magical animation energy — no metabolism
  },
  archetype: {
    stature_m:   Math.round(2.80 * M),  mass_kg: Math.round(1800 * KG),  // TODO: density ~2700 kg/m³ × 0.67 m³ body volume
    visionRange_m: Math.round(80 * M),  visionArcDeg: 120,  hearingRange_m: Math.round(20 * M),  // TODO: vibration-sensing through stone
    decisionLatency_s: Math.round(1.50 * S),  attentionDepth: 2,  threatHorizon_m: Math.round(30 * M),
    statureVar: q(0.02),  massVar: q(0.04),   // constructed to spec — minimal variance
    reachVar: q(0.04),  actuatorScaleVar: q(0.06),  structureScaleVar: q(0.04),
    actuatorMassFrac: q(0.0),  actuatorMassVar: q(0.02),   // TODO: no muscle; magical actuation
    peakForce_N:     Math.round(12_000 * N),  peakForceVar:    q(0.12),  // TODO: granite compressive model stub
    peakPower_W:     Math.round(3_000 * W),   peakPowerVar:    q(0.14),  // TODO: stub — constrained by joint rotation speed
    continuousPower_W: Math.round(3_000 * W), continuousPowerVar: q(0.10),  // no fatigue distinction
    reserveEnergy_J:   100_000 * J,           reserveEnergyVar: q(0.10),  // TODO: magical energy reservoir
    conversionEfficiency: q(0.98),             efficiencyVar: q(0.02),
    reactionTime_s: Math.round(0.70 * S),      reactionTimeVar: q(0.16),
    controlQuality: q(0.60),  controlVar: q(0.14),
    stability:      q(0.92),  stabilityVar: q(0.08),  // very hard to knock down
    fineControl:    q(0.25),  fineControlVar: q(0.20),  // stone fingers — poor fine manipulation
    surfaceIntegrity:   q(1.60),  surfaceVar:  q(0.08),
    bulkIntegrity:      q(1.70),  bulkVar:     q(0.08),
    structureIntegrity: q(2.00),  structVar:   q(0.06),  // granite — extreme structural resistance
    distressTolerance:  q(1.00),  distressVar: q(0.02),  // no pain
    shockTolerance:     q(0.95),  shockVar:    q(0.04),
    concussionTolerance: q(1.00), concVar:     q(0.02),
    heatTolerance: q(0.95),  heatVar: q(0.06),  // TODO: lava/magma may soften stone
    coldTolerance: q(1.00),  coldVar: q(0.02),
    fatigueRate:   q(0.00),  fatigueVar: q(0.01),  // TODO: no fatigue
    recoveryRate:  q(0.00),  recoveryVar: q(0.01),  // TODO: needs repair, not biological healing
    cognition: {
      linguistic:          q(0.20),  // follows bound instructions
      logicalMathematical: q(0.15),
      spatial:             q(0.45),
      bodilyKinesthetic:   q(0.55),
      musical:             q(0.02),
      interpersonal:       q(0.05),
      intrapersonal:       q(0.05),
      naturalist:          q(0.10),
      interSpecies:        q(0.05),
    },
  },
  lore: "Constructed from enchanted granite to a creator's instruction set. Nigh-indestructible to mundane arms. TODO: integrate construct capability flags (disease-immune, bleed-immune, poison-immune) and magical energy reservoir field.",
};

// ── Fey: Pixie ────────────────────────────────────────────────────────────────

/**
 * PIXIE — diminutive fey creature with flight capability.
 *
 * TODO (Phase 2 calibration):
 *   - Flight mechanic: requires Entity.mount? or a new innateCapabilities
 *     entry for sustained flight — not currently modelled in ananke kernel.
 *   - Mass: insectoid fey body ~0.2 kg.
 *   - peakForce_N / peakPower_W: near zero for combat; fighting value is
 *     entirely in mobility and magical abilities (future phase).
 */
export const PIXIE_SPECIES: SpeciesDefinition = {
  id:          "pixie",
  name:        "Pixie",
  description: "Tiny winged fey. Exceptional reaction speed; negligible physical strength. Flight requires future capability hook.", // TODO: flight capability
  physiology: {
    bmrMultiplier: q(1.40),  // high metabolism — rapid wing beat; TODO: verify against insect metabolic scaling
    naturalInsulation_m2KW: 0.01,
  },
  archetype: {
    stature_m:   Math.round(0.20 * M),  mass_kg: Math.round(0.2 * KG),  // TODO: ~200 g
    visionRange_m: Math.round(100 * M), visionArcDeg: 160,  hearingRange_m: Math.round(40 * M),  // wide arc for in-flight awareness
    decisionLatency_s: Math.round(0.10 * S),  attentionDepth: 4,  threatHorizon_m: Math.round(40 * M),
    statureVar: q(0.08),  massVar: q(0.20),
    reachVar: q(0.14),  actuatorScaleVar: q(0.18),  structureScaleVar: q(0.16),
    actuatorMassFrac: q(0.50),  actuatorMassVar: q(0.22),  // wing muscles dominate
    peakForce_N:     Math.round(15 * N),    peakForceVar:    q(0.28),  // TODO: tiny limbs
    peakPower_W:     Math.round(8 * W),     peakPowerVar:    q(0.30),
    continuousPower_W: Math.round(5 * W),   continuousPowerVar: q(0.30),
    reserveEnergy_J:   500 * J,             reserveEnergyVar: q(0.30),  // TODO: very limited energy reserve
    conversionEfficiency: q(0.80),           efficiencyVar: q(0.14),
    reactionTime_s: Math.round(0.08 * S),    reactionTimeVar: q(0.16),  // fastest of all species
    controlQuality: q(0.90),  controlVar: q(0.12),
    stability:      q(0.50),  stabilityVar: q(0.28),  // in-air stability varies widely
    fineControl:    q(0.88),  fineControlVar: q(0.14),
    surfaceIntegrity:   q(0.50),  surfaceVar:  q(0.20),
    bulkIntegrity:      q(0.40),  bulkVar:     q(0.22),
    structureIntegrity: q(0.40),  structVar:   q(0.22),  // tiny and fragile
    distressTolerance:  q(0.35),  distressVar: q(0.30),
    shockTolerance:     q(0.30),  shockVar:    q(0.30),
    concussionTolerance: q(0.30), concVar:     q(0.28),
    heatTolerance: q(0.40),  heatVar: q(0.28),
    coldTolerance: q(0.35),  coldVar: q(0.28),
    fatigueRate:   q(1.40),  fatigueVar: q(0.24),  // exhausts very quickly
    recoveryRate:  q(1.20),  recoveryVar: q(0.22),
    cognition: {
      linguistic:          q(0.65),
      logicalMathematical: q(0.55),
      spatial:             q(0.90),  // exceptional 3D navigation for flight
      bodilyKinesthetic:   q(0.88),
      musical:             q(0.85),
      interpersonal:       q(0.75),
      intrapersonal:       q(0.65),
      naturalist:          q(0.80),
      interSpecies:        q(0.72),
    },
  },
  lore: "Diminutive fey; combat value lies in speed and evasion, not force. TODO: sustained flight capability must be modelled as an innateCapability once the kernel gains aerial movement support.",
};

// ── Registry self-registration ────────────────────────────────────────────────
// Import the registry and register extended species when this module is loaded.
// Import is deferred to avoid circular dependency with registry.ts.

import { registerSpecies } from "./registry.js";

registerSpecies(SKELETON_SPECIES);
registerSpecies(ZOMBIE_SPECIES);
registerSpecies(STONE_GOLEM_SPECIES);
registerSpecies(PIXIE_SPECIES);
