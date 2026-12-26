import type { WorldObject } from "@/domain/types";

/**
 * Layer B: Renderer-agnostic interactive exploration objects on the starter island.
 * Tapping an object triggers a playful mascot discovery — no scoring or streaks.
 */
export const WORLD_OBJECTS: WorldObject[] = [
  {
    id: "wishing-well",
    locationId: "discovery-cottage",
    titleKey: "discoveries.wishingWell.title",
    factKey: "discoveries.wishingWell.fact",
    voiceKey: "discoveries.wishingWell.voice",
    icon: "well",
  },
  {
    id: "bluebird",
    locationId: "story-treehouse",
    titleKey: "discoveries.bluebird.title",
    factKey: "discoveries.bluebird.fact",
    voiceKey: "discoveries.bluebird.voice",
    icon: "bird",
  },
  {
    id: "sailboat",
    locationId: "lagoon-dock",
    titleKey: "discoveries.sailboat.title",
    factKey: "discoveries.sailboat.fact",
    voiceKey: "discoveries.sailboat.voice",
    icon: "boat",
  },
  {
    id: "butterflies",
    locationId: "color-garden",
    titleKey: "discoveries.butterflies.title",
    factKey: "discoveries.butterflies.fact",
    voiceKey: "discoveries.butterflies.voice",
    icon: "butterfly",
  },
];
