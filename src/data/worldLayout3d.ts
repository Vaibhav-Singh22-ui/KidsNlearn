import type { DiscoveryObjectId, LocationId } from "@/domain/types";

/**
 * Layer D (3D-only layout coordinates + procedural height function).
 * Every landmark, prop, path stone, and fox waypoint queries getTerrainHeight(x, z)
 * so nothing floats or sinks, and fox stopping pads never overlap scenery.
 */
export type Vec3 = [number, number, number];

export const WATER_LEVEL = -0.18;

/**
 * Smooth heightfield for the sculpted miniature Starter Island.
 * Produces natural shoreline slope, sandy beach shelf, gentle rolling hills,
 * a shallow lagoon cove in the southeast, and an elevated Puzzle Hill in the northeast.
 */
export function getTerrainHeight(x: number, z: number): number {
  const r = Math.hypot(x * 0.94, z * 1.02);

  // Subtle organic coastline undulation
  const angle = Math.atan2(z, x);
  const coastWobble =
    Math.sin(angle * 3 + 0.4) * 0.52 +
    Math.cos(angle * 5 - 0.8) * 0.25 +
    Math.sin(angle * 2 + 1.2) * 0.3;
  const effR = r + coastWobble * 0.65;

  // Lagoon cove carving (southeast around x=4.6, z=2.9)
  const coveDist = Math.hypot(x - 4.7, z - 3.0);
  const coveDip = Math.max(0, 1 - coveDist / 2.95);
  const coveFactor = coveDip * coveDip * (3 - 2 * coveDip);

  // Main island radial profile (expanded ~15% in Phase 5.2C.5 while keeping cove anchored)
  const t = Math.max(0, Math.min(1, (effR - 4.65) / 3.55));
  const smoothDrop = t * t * (3 - 2 * t);
  let h = 0.58 * (1 - smoothDrop) - 0.55 * smoothDrop;

  // Gentle meadow rolling undulation inside island
  const innerMask = Math.max(0, 1 - t);
  h +=
    innerMask *
    (Math.sin(x * 0.42 + 0.5) * 0.08 + Math.cos(z * 0.46 - 0.3) * 0.07);

  // Soft west hill behind Discovery Cottage & Story Treehouse
  const westDist = Math.hypot(x + 3.2, z + 3.0);
  const westHill = Math.max(0, 1 - westDist / 3.9);
  h += westHill * westHill * 0.68;

  // Distinct elevated Puzzle Hill (northeast)
  const puzzleDist = Math.hypot(x - 3.7, z + 3.15);
  const puzzleHill = Math.max(0, 1 - puzzleDist / 2.85);
  const puzzleSmooth = puzzleHill * puzzleHill * (3 - 2 * puzzleHill);
  h += puzzleSmooth * 1.18;

  // Apply gentle lagoon cove depression
  h -= coveFactor * 1.05;

  // Gently flatten small playable pads under the main locations so structures sit crisply
  const pads: { x: number; z: number; radius: number; targetY: number }[] = [
    { x: -3.5, z: 2.0, radius: 1.5, targetY: 0.48 }, // Discovery Cottage
    { x: -2.7, z: -2.8, radius: 1.5, targetY: 0.78 }, // Story Treehouse
    { x: 1.15, z: 0.65, radius: 1.45, targetY: 0.52 }, // Color Garden
    { x: 3.7, z: -3.15, radius: 1.4, targetY: 1.42 }, // Puzzle Hill
    { x: -0.45, z: 1.25, radius: 1.0, targetY: 0.52 }, // Central meadow hub
  ];

  for (const pad of pads) {
    const d = Math.hypot(x - pad.x, z - pad.z);
    if (d < pad.radius + 0.8) {
      const k = Math.max(0, Math.min(1, (pad.radius + 0.8 - d) / 0.8));
      const blend = k * k * (3 - 2 * k);
      h = h * (1 - blend) + pad.targetY * blend;
    }
  }

  return h;
}

function onGround(x: number, z: number, offsetY = 0): Vec3 {
  return [x, getTerrainHeight(x, z) + offsetY, z];
}

export const WORLD_LOCATION_POSITIONS_3D: Record<LocationId, Vec3> = {
  "discovery-cottage": onGround(-3.5, 2.0, 0),
  "story-treehouse": onGround(-2.7, -2.8, 0),
  "color-garden": onGround(1.15, 0.65, 0),
  "lagoon-dock": [4.15, -0.02, 2.45], // Pier extends directly across shallow lagoon water
  "puzzle-hill": onGround(3.7, -3.15, 0),
};

export const WORLD_OBJECT_POSITIONS_3D: Record<DiscoveryObjectId, Vec3> = {
  "wishing-well": onGround(-1.65, 2.65, 0),
  bluebird: [-1.15, 2.45, -2.2],
  sailboat: [5.95, WATER_LEVEL + 0.04, 3.55],
  butterflies: [1.35, 1.55, -0.35],
};

// Central meadow hub used as an unobstructed intermediate waypoint for fox walking
export const FOX_HUB_WAYPOINT_3D: Vec3 = onGround(-0.45, 1.25, 0);
export const FOX_HOME_POSITION_3D: Vec3 = FOX_HUB_WAYPOINT_3D;

// Safe, unobstructed stopping pads positioned OUTSIDE every landmark footprint
export const FOX_VISIT_OFFSETS_3D: Record<LocationId, Vec3> = {
  "discovery-cottage": onGround(-1.95, 1.25, 0),
  "story-treehouse": onGround(-1.2, -1.25, 0),
  "color-garden": onGround(-0.35, 1.05, 0),
  "lagoon-dock": onGround(2.45, 1.85, 0),
  "puzzle-hill": onGround(1.85, -1.45, 0),
};

// Safe facing targets so the fox gently looks toward the landmark when standing nearby
export const FOX_LOOK_TARGETS_3D: Record<LocationId, Vec3> =
  WORLD_LOCATION_POSITIONS_3D;

// Friendly thumbnail artwork shown inside the Location Information Panel
export const LOCATION_THUMBNAILS: Record<LocationId, string> = {
  "discovery-cottage": "/images/hero-adventure.jpg",
  "color-garden": "/images/item-butterfly.svg",
  "lagoon-dock": "/images/count-2.svg",
  "story-treehouse": "/images/story-cover.jpg",
  "puzzle-hill": "/images/about-play.jpg",
};
