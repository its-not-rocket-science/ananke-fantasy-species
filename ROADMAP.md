# ananke-fantasy-species — Roadmap

## Phase 1 (current — v0.1.x): Core registry + stub extended species

- Re-export and index all 14 built-in ananke species
- Registry API: `getSpeciesByName()`, `listSpecies()`, `registerSpecies()`, `unregisterSpecies()`
- 4 extended stub species (SKELETON, ZOMBIE, STONE_GOLEM, PIXIE) with TODO markers
  for physiological values that require ananke validation framework calibration
- Vitest test suite (14 built-ins present, registry CRUD, stub required fields)

## Phase 2: 10 additional fantasy species with calibrated physiology

Target species to add:

| Id              | Category      | Key calibration challenge                               |
|-----------------|---------------|---------------------------------------------------------|
| lich            | Undead        | Magical energy reservoir; immune to physical fatigue    |
| revenant        | Undead        | Partial cognition restored; slow regeneration           |
| sylph           | Fey elemental | Air-affinity; cold-tolerant; lightweight                |
| undine          | Fey elemental | Water-breathing; cold-adapted; swim speed               |
| gnome           | Fey humanoid  | Small; high logicalMathematical; craft aptitude         |
| imp             | Infernal      | Small; poison delivery; flight (requires kernel hook)   |
| minotaur        | Mythological  | Bull head; high force; limited fineControl              |
| merfolk         | Aquatic       | Requires dual terrain (swim/walk) speed model           |
| harpy           | Avian hybrid  | AVIAN_PLAN body plan; flight; talons as natural weapons |
| iron_golem      | Construct     | Higher mass/force than stone_golem; heat-vulnerable     |

Calibration method: run each species against ananke's arena framework and
compare force/power output against scaled biomechanical reference data.

## Phase 3: Species encounter tables (CR-style matchup data)

- JSON encounter table mapping species pairings to expected win-rate ranges
- Data sourced from ananke arena runs across 50 seeds per pairing
- Covers all Phase 1 + Phase 2 species (cross-product of 18 × 18 pairings)
- Output: `encounterTable.json` committed as a golden fixture

## Phase 4: Body-plan visual descriptors for renderer integration

- Per-species visual descriptor records aligned with ananke's `RigSnapshot`
  and `AnimationHints` interfaces (ananke `model3d.ts`)
- Segmentation maps matching ananke body plan region ids (head, torso,
  leftArm, rightArm, leftLeg, rightLeg)
- Format: JSON + TypeScript types; renderer-agnostic
- Enables ananke `bridge/index.ts` `BridgeEngine` consumers to load
  species-appropriate rigs without manual mapping
