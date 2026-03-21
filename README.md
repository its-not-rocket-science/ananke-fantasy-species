# ananke-fantasy-species

Physically grounded `SpeciesDefinition`, `Archetype`, and `BodyPlan` exports for seven fantasy species: Elf, Dwarf, Orc, Halfling, Troll, Goblin, and Giant. The package also ships a first historical battle module for a scaled Agincourt engagement.

## Included exports

- `ELF_BODY_PLAN`, `ELF_ARCHETYPE`, `ELF_SPECIES`
- `DWARF_BODY_PLAN`, `DWARF_ARCHETYPE`, `DWARF_SPECIES`
- `ORC_BODY_PLAN`, `ORC_ARCHETYPE`, `ORC_SPECIES`
- `HALFLING_BODY_PLAN`, `HALFLING_ARCHETYPE`, `HALFLING_SPECIES`
- `TROLL_BODY_PLAN`, `TROLL_ARCHETYPE`, `TROLL_SPECIES`
- `GOBLIN_BODY_PLAN`, `GOBLIN_ARCHETYPE`, `GOBLIN_SPECIES`
- `GIANT_BODY_PLAN`, `GIANT_ARCHETYPE`, `GIANT_SPECIES`
- `FANTASY_SPECIES`, `ALL_SPECIES`, and registry helpers
- `AGINCOURT_SCENARIO`, Agincourt force archetypes, and historical battle validation/loading helpers

## Physical grounding

Each species folder contains a `sources.md` file with the analogue and citations used to keep the numbers tied to real biological or biomechanical references. Historical battle folders use the same pattern to explain force composition, terrain, and scenario scaling choices.

## Testing

Vitest coverage includes a per-species smoke test that verifies:

1. individual generation does not throw; and
2. a minimal single-entity world survives 200 idle ticks.
