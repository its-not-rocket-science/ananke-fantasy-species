# @its-not-rocket-science/ananke-fantasy-species

A curated data + TypeScript pack of fantasy species body-plans and archetypes for
[@its-not-rocket-science/ananke](https://github.com/its-not-rocket-science/ananke).

Extends the 14 built-in species already shipped with ananke (elves, dwarves, orcs,
dragons, and more) with additional content and a convenient registry API.

---

## Install

```
npm install @its-not-rocket-science/ananke-fantasy-species
```

This package lists `@its-not-rocket-science/ananke` as a peer dependency.

---

## Quick start

```typescript
import {
  getSpeciesByName,
  generateSpeciesIndividual,
  listSpecies,
  SKELETON_SPECIES,
} from "@its-not-rocket-science/ananke-fantasy-species";

// Look up a built-in species by id
const elf = getSpeciesByName("elf");
if (elf) {
  const individual = generateSpeciesIndividual(elf, /* seed */ 42);
  console.log(individual.attributes.performance.peakForce_N);
}

// List all registered species ids (built-ins + extended)
console.log(listSpecies());
// => ["elf", "dwarf", ..., "skeleton", "zombie", "stone_golem", "pixie"]

// Use an extended stub species directly
const golem = generateSpeciesIndividual(SKELETON_SPECIES, 99);
console.log(golem.physiology?.coldBlooded); // true
```

---

## Species included

### Built-in (re-exported from ananke)

| Id         | Category            | Notable physiology                                    |
|------------|---------------------|-------------------------------------------------------|
| elf        | Fantasy humanoid    | High fine control; slow BMR; keen senses              |
| dwarf      | Fantasy humanoid    | Dense bone (reinforcedStructure trait); high stability|
| halfling   | Fantasy humanoid    | Low mass; fast reactions; exceptional interpersonal   |
| orc        | Fantasy humanoid    | High peak force; pain tolerant; fast fatigue          |
| ogre       | Fantasy humanoid    | Immense strength; very slow cognition                 |
| goblin     | Fantasy humanoid    | Fastest reflexes of all humanoid species              |
| troll      | Fantasy humanoid    | Rapid regeneration; fire-vulnerable; thick hide       |
| vulcan     | Sci-fi humanoid     | Low variance; meditative BMR; pain suppression        |
| klingon    | Sci-fi humanoid     | Redundant organ shock tolerance; high-aggression BMR  |
| romulan    | Sci-fi humanoid     | Disciplined cognition; moderately high variance       |
| dragon     | Mythological        | Massive; ectotherm; scales insulation; natural weapons|
| centaur    | Mythological        | Quadruped body plan; high continuous power            |
| satyr      | Mythological        | High musical/interpersonal cognition                  |
| heechee    | Fictional           | Novel neurology; alien sensory profile                |

### Extended stubs (this package, Phase 1)

| Id          | Category   | Status | Notes                                                |
|-------------|------------|--------|------------------------------------------------------|
| skeleton    | Undead     | STUB   | No soft tissue; no pain; coldBlooded; TODO: magic energy |
| zombie      | Undead     | STUB   | Decaying flesh; tireless; TODO: bite-disease mechanic |
| stone_golem | Construct  | STUB   | Extreme structural integrity; TODO: construct caps   |
| pixie       | Fey        | STUB   | Diminutive; fastest reaction time; TODO: flight hook |

Stub species have clearly marked TODO comments in `src/extended-species.ts` for
all values that require calibration against the ananke validation framework.

---

## Registry API

```typescript
import {
  getSpeciesByName,   // (name: string) => SpeciesDefinition | undefined
  listSpecies,        // () => string[]
  listSpeciesDefinitions, // () => SpeciesDefinition[]
  registerSpecies,    // (species: SpeciesDefinition) => void  (throws on duplicate)
  unregisterSpecies,  // (id: string) => void
  SPECIES_REGISTRY,   // Map<string, SpeciesDefinition>
} from "@its-not-rocket-science/ananke-fantasy-species";
```

### Adding a custom species

Implement the `SpeciesDefinition` interface from ananke and register it:

```typescript
import type { SpeciesDefinition } from "@its-not-rocket-science/ananke-fantasy-species";
import { registerSpecies } from "@its-not-rocket-science/ananke-fantasy-species";
import { q } from "@its-not-rocket-science/ananke";

const MY_SPECIES: SpeciesDefinition = {
  id:          "my_species",
  name:        "My Custom Species",
  description: "...",
  archetype: {
    // See ananke SpeciesDefinition for the full Archetype field list.
    // All fields use SI units stored as fixed-point integers.
    stature_m:  1_850,   // 1.85 m (SCALE.m = 1000)
    mass_kg:    70_000,  // 70 kg  (SCALE.kg = 1000)
    // ... all other required Archetype fields
  },
};

registerSpecies(MY_SPECIES);
```

For the full `SpeciesDefinition` and `Archetype` interfaces, see:
- [ananke species.ts source](https://github.com/its-not-rocket-science/ananke/blob/master/src/species.ts)
- [ananke archetypes.ts source](https://github.com/its-not-rocket-science/ananke/blob/master/src/archetypes.ts)

---

## Links

- ananke engine: https://github.com/its-not-rocket-science/ananke
- ananke npm: https://www.npmjs.com/package/@its-not-rocket-science/ananke
- Issue tracker: https://github.com/its-not-rocket-science/ananke-fantasy-species/issues
