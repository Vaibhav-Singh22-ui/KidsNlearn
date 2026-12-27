import type { ModularPiecePlacement } from "@/features/world3d/environment/ModularLandmark3D";

/**
 * Pure 3D composition data for the complete Lagoon Dock pier (Layer D).
 * Zero React, Three.js, or learning/activity imports.
 *
 * ROOT-CAUSE FIX:
 * The island shoreline drops toward the lagoon cove along dock-LOCAL +X
 * (NOT local Z — previous dock ran sideways across the cove mouth!).
 *
 * Coordinates are relative to WORLD_LOCATION_POSITIONS_3D["lagoon-dock"] = [4.15, -0.02, 2.45],
 * rotated LAGOON_DOCK_ROTATION_Y = -0.55 rad so:
 *   - Fox pad (2.45, 1.85)       -> local (-1.76, +0.38), groundY = +0.57m
 *   - Grassy shore edge          -> local X = -1.40, groundY = +0.54m
 *   - Beach transition           -> local X = -0.60, groundY = +0.09m
 *   - Waterline (y = -0.18)      -> local X = -0.25, groundY = -0.18m
 *   - Pier outer landing         -> local X = +1.34, waterDepth ≈ 0.90m
 *   - Sailboat (5.95, 3.55)      -> local (+2.11, 0.00), waterDepth = 0.87m
 */
export const LAGOON_DOCK_ROTATION_Y = -0.55;

/** Main pier deck top surface height in dock-local Y (world Y = +0.26, 0.44m above water). */
export const LAGOON_DOCK_DECK_Y = 0.28;

/**
 * Modular Quaternius village & nature parts merged by material via ModularLandmark3D.
 * Paired with structural planks, beams, seabed-grounded pilings, mooring bollard,
 * barrel & lantern rendered as crisp custom timber accents in IslandLandmarks.tsx.
 */
export const LAGOON_DOCK_PIECES: ModularPiecePlacement[] = [
  // Two stepped approach decks bridging grassy bank -> main pier smoothly
  {
    url: "/models/village/Floor_WoodLight.gltf",
    position: [-1.42, 0.56, 0],
    scale: [0.22, 1.8, 0.5],
    kind: "village",
  },
  {
    url: "/models/village/Floor_WoodDark.gltf",
    position: [-1.06, 0.42, 0],
    scale: [0.2, 1.8, 0.5],
    kind: "village",
  },

  // Continuous main wooden pier deck (X = -0.88 .. +0.76, width 1.00m) — alternating oak bays
  {
    url: "/models/village/Floor_WoodLight.gltf",
    position: [-0.47, LAGOON_DOCK_DECK_Y, 0],
    scale: [0.42, 1.8, 0.5],
    kind: "village",
  },
  {
    url: "/models/village/Floor_WoodDark.gltf",
    position: [0.35, LAGOON_DOCK_DECK_Y, 0],
    scale: [0.42, 1.8, 0.5],
    kind: "village",
  },

  // Widened outer mooring landing (X = +0.72 .. +1.36, width 1.38m) facing the sailboat
  {
    url: "/models/village/Floor_WoodLight.gltf",
    position: [1.04, LAGOON_DOCK_DECK_Y, 0],
    scale: [0.34, 1.8, 0.69],
    kind: "village",
  },

  // Low child-friendly wooden safety rails along the inner walkway (open entrance & open boat end)
  {
    url: "/models/village/Prop_WoodenFence_Extension1.gltf",
    position: [-0.14, LAGOON_DOCK_DECK_Y, -0.46],
    scale: [0.76, 0.46, 0.85],
    kind: "village",
  },
  {
    url: "/models/village/Prop_WoodenFence_Extension1.gltf",
    position: [-0.14, LAGOON_DOCK_DECK_Y, 0.46],
    scale: [0.76, 0.46, 0.85],
    kind: "village",
  },

  // Restrained nautical cargo crates stacked cleanly on the north corner of the outer landing
  {
    url: "/models/village/Prop_Crate.gltf",
    position: [1.06, LAGOON_DOCK_DECK_Y + 0.01, -0.46],
    rotation: [0, 0.24, 0],
    scale: 0.3,
    kind: "village",
  },
  {
    url: "/models/village/Prop_Crate.gltf",
    position: [1.03, LAGOON_DOCK_DECK_Y + 0.33, -0.46],
    rotation: [0, -0.42, 0],
    scale: 0.2,
    kind: "village",
  },

  // Natural shoreline connection flanking the dock entrance (keeps fox path wide open)
  {
    url: "/models/nature/Pebble_Round_1.gltf",
    position: [-0.95, 0.28, -0.78],
    rotation: [0, 0.7, 0],
    scale: 0.56,
    kind: "nature",
  },
  {
    url: "/models/nature/Pebble_Round_2.gltf",
    position: [-0.88, 0.26, 0.76],
    rotation: [0, 2.2, 0],
    scale: 0.52,
    kind: "nature",
  },
  {
    url: "/models/nature/Grass_Common_Tall.gltf",
    position: [-1.18, 0.42, -0.82],
    rotation: [0, 1.1, 0],
    scale: 0.19,
    kind: "nature",
  },
  {
    url: "/models/nature/Grass_Common_Tall.gltf",
    position: [-1.12, 0.4, 0.84],
    rotation: [0, 3.6, 0],
    scale: 0.18,
    kind: "nature",
  },
  {
    url: "/models/nature/Plant_7.gltf",
    position: [-0.55, 0.04, -0.82],
    rotation: [0, 0.9, 0],
    scale: 0.32,
    kind: "nature",
  },
  {
    url: "/models/nature/Plant_7.gltf",
    position: [-0.5, 0.04, 0.8],
    rotation: [0, 2.8, 0],
    scale: 0.28,
    kind: "nature",
  },
];

/**
 * Structural dock timber specs (rendered crisp and thick so the pier reads solidly from all angles).
 * Every piling bottoms out safely below the actual cove seabed heightfield.
 */
export const LAGOON_DOCK_PILINGS: {
  x: number;
  z: number;
  topY: number;
  bottomY: number;
}[] = [
  // Inner shoreline support pair (localX = -0.82, groundY ≈ +0.23)
  { x: -0.82, z: -0.44, topY: LAGOON_DOCK_DECK_Y + 0.18, bottomY: -0.05 },
  { x: -0.82, z: 0.44, topY: LAGOON_DOCK_DECK_Y + 0.18, bottomY: -0.05 },
  // Mid-pier support pair (localX = -0.10, groundY ≈ -0.30)
  { x: -0.1, z: -0.44, topY: LAGOON_DOCK_DECK_Y + 0.16, bottomY: -0.65 },
  { x: -0.1, z: 0.44, topY: LAGOON_DOCK_DECK_Y + 0.16, bottomY: -0.65 },
  // Outer landing transition pair (localX = +0.62, groundY ≈ -0.83)
  { x: 0.62, z: -0.44, topY: LAGOON_DOCK_DECK_Y + 0.18, bottomY: -1.15 },
  { x: 0.62, z: 0.44, topY: LAGOON_DOCK_DECK_Y + 0.18, bottomY: -1.15 },
  // Outer T-landing corner pilings (localX = +1.28, groundY ≈ -1.08)
  { x: 1.28, z: -0.62, topY: LAGOON_DOCK_DECK_Y + 0.24, bottomY: -1.35 },
  { x: 1.28, z: 0.62, topY: LAGOON_DOCK_DECK_Y + 0.24, bottomY: -1.35 },
];
