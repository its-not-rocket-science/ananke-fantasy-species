import type { BodyPlan, BodySegment } from "#ananke-internals";
import { HUMANOID_PLAN } from "#ananke-internals";

export function cloneHumanoidPlan(
  id: string,
  overrides: Record<string, Partial<BodySegment>>,
): BodyPlan {
  return {
    ...HUMANOID_PLAN,
    id,
    segments: HUMANOID_PLAN.segments.map((segment) => {
      const override = overrides[segment.id];
      const merged: BodySegment = {
        ...segment,
        ...override,
        exposureWeight: {
          ...segment.exposureWeight,
          ...override?.exposureWeight,
        },
      };

      if (override?.tags !== undefined) {
        merged.tags = override.tags;
      }

      return merged;
    }),
  };
}
