import type { DiscoveryObjectId, LocationId } from "@/domain/types";

/**
 * Layer D (2D-only layout coordinates): Percentage anchors on the painted 16:9 starter island map.
 * When a future 3D renderer is approved, only a separate 3D layout file ([x, y, z]) is added —
 * domain logic, world locations, objects, and activities remain untouched.
 */
export type Anchor2D = {
  xPercent: number;
  yPercent: number;
};

export const WORLD_LOCATION_ANCHORS_2D: Record<LocationId, Anchor2D> = {
  "discovery-cottage": { xPercent: 27, yPercent: 72 },
  "story-treehouse": { xPercent: 37, yPercent: 18 },
  "color-garden": { xPercent: 58, yPercent: 45 },
  "lagoon-dock": { xPercent: 76, yPercent: 74 },
  "puzzle-hill": { xPercent: 74, yPercent: 25 },
};

export const WORLD_OBJECT_ANCHORS_2D: Record<DiscoveryObjectId, Anchor2D> = {
  "wishing-well": { xPercent: 41, yPercent: 62 },
  bluebird: { xPercent: 24, yPercent: 32 },
  sailboat: { xPercent: 77, yPercent: 61 },
  butterflies: { xPercent: 52, yPercent: 61 },
};
