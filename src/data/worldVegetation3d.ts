/**
 * Pure 3D vegetation data (Layer D).
 * Contains only model IDs, public asset paths, declarative material hints, and placement transforms.
 * Zero React, Three.js, or learning/activity coupling so future worlds and games can reuse these props.
 */
export type VegetationModelId =
  | "common-tree-3"
  | "common-tree-5"
  | "pine-5"
  | "bush-common"
  | "bush-common-flowers"
  | "grass-short"
  | "flower-group"
  | "rock-medium-1"
  | "rock-medium-2"
  | "rock-path-small"
  | "pebble-round";

export type VegetationPlacement = {
  x: number;
  z: number;
  /** Uniform scale multiplier matched to the Starter Island coordinate system */
  scale: number;
  /** Yaw rotation in radians around the vertical Y axis */
  rotationY: number;
  /** Optional subtle vertical sink offset (meters) to seat props on slopes */
  offsetY?: number;
  /** Optional subtle hex tint multiplied onto instanceColor for natural variation */
  tint?: string;
};

export type VegetationMaterialTuning = {
  /** Override GLTF alphaMode to opaque (e.g., solid bark exported with MASK) */
  forceOpaque?: boolean;
  /** Force FrontSide culling for solid closed meshes (cuts mobile backface cost) */
  frontSideOnly?: boolean;
  /** Cutout threshold for alpha-tested foliage cards */
  alphaTest?: number;
  /** Explicit roughness override for soft storybook shading */
  roughness?: number;
  /** Subtle backlit emissive tint simulating soft storybook leaf translucency */
  emissive?: string;
  emissiveIntensity?: number;
  /** Remap dark red/autumn source texture RGB into cheerful storybook green, preserving alpha */
  recolorToGreen?: boolean;
};

export const VEGETATION_MODEL_PATHS: Record<VegetationModelId, string> = {
  "common-tree-3": "/models/nature/CommonTree_3.gltf",
  "common-tree-5": "/models/nature/CommonTree_5.gltf",
  "pine-5": "/models/nature/Pine_5.gltf",
  "bush-common": "/models/nature/Bush_Common.gltf",
  "bush-common-flowers": "/models/nature/Bush_Common_Flowers.gltf",
  "grass-short": "/models/nature/Grass_Common_Short.gltf",
  "flower-group": "/models/nature/Flower_3_Group.gltf",
  "rock-medium-1": "/models/nature/Rock_Medium_1.gltf",
  "rock-medium-2": "/models/nature/Rock_Medium_2.gltf",
  "rock-path-small": "/models/nature/RockPath_Round_Small_1.gltf",
  "pebble-round": "/models/nature/Pebble_Round_1.gltf",
};

/**
 * Per-material overrides derived from inspecting the raw Quaternius glTF files:
 * - Bark_NormalTree exports alphaMode=MASK despite being 100% opaque -> force opaque & FrontSide.
 * - Solid rocks/paths export doubleSided=true -> FrontSide cuts unnecessary mobile overdraw.
 * - Foliage cards remain alpha-tested (never blended transparent) for crisp sorting & speed.
 */
export const VEGETATION_MATERIAL_RULES: Record<
  string,
  VegetationMaterialTuning
> = {
  Bark_NormalTree: { forceOpaque: true, frontSideOnly: true, roughness: 0.94 },
  Leaves_NormalTree: {
    alphaTest: 0.35,
    roughness: 0.86,
    emissive: "#4f8a22",
    emissiveIntensity: 0.2,
  },
  Leaves_Pine: {
    alphaTest: 0.35,
    roughness: 0.86,
    emissive: "#3b7a2c",
    emissiveIntensity: 0.28,
  },
  Leaves_TwistedTree: {
    alphaTest: 0.35,
    roughness: 0.86,
    recolorToGreen: true,
    emissive: "#4a8c28",
    emissiveIntensity: 0.2,
  },
  Leaves: {
    alphaTest: 0.32,
    roughness: 0.84,
    emissive: "#467d22",
    emissiveIntensity: 0.14,
  },
  Flowers: { alphaTest: 0.32, roughness: 0.78 },
  Grass: {
    forceOpaque: true,
    roughness: 0.88,
    emissive: "#4f8a26",
    emissiveIntensity: 0.12,
  },
  Rocks: {
    forceOpaque: true,
    frontSideOnly: true,
    roughness: 0.95,
    emissive: "#7c8774",
    emissiveIntensity: 0.16,
  },
  PathRocks: { forceOpaque: true, frontSideOnly: true, roughness: 0.94 },
};

/**
 * Verified Starter Island placements (Phase 5.2C.1 mobile visual refinement).
 * Scales account for raw Quaternius model heights relative to the ~1.3m fox & landmarks:
 * - CommonTree_3: ~9.43m raw -> 0.20–0.22 = ~1.89–2.07m tall
 * - CommonTree_5: ~7.01m raw -> 0.19–0.22 = ~1.33–1.54m tall
 * - Pine_5:       ~8.72m raw -> 0.21–0.24 = ~1.83–2.09m tall
 * - Bush_*:       ~1.58m raw -> 0.30–0.38 = ~0.47–0.60m tall
 * - Grass_Short:  ~1.33m raw -> 0.18–0.22 = ~0.24–0.29m tall
 * - Flower_Group: ~2.06m raw -> 0.18–0.21 = ~0.37–0.43m tall
 * - Rock_Medium:  ~1.9–2.26m -> 0.19–0.24 = ~0.36–0.54m tall
 * - RockPath:     ~1.06×1.48m -> 0.50–0.56 (fox-scaled stepping stones)
 * - Pebble:       ~0.50×0.37m -> 0.52–0.68 (shoreline scale relative to dock planks)
 *
 * Trees near the Story Treehouse & front meadow are scaled/shifted back slightly
 * so the treehouse silhouette, all 5 locations, bridge, discoveries, and fox stay clear.
 */
export const STARTER_ISLAND_VEGETATION: Record<
  VegetationModelId,
  VegetationPlacement[]
> = {
  "common-tree-3": [
    { x: -5.3, z: 0.45, scale: 0.22, rotationY: 0.4, tint: "#f7fff2" },
    { x: -5.25, z: -1.95, scale: 0.21, rotationY: 1.9, tint: "#eefce8" },
    { x: -0.85, z: -4.55, scale: 0.2, rotationY: 3.1, tint: "#fffdf0" },
    { x: 4.95, z: -3.55, scale: 0.21, rotationY: 4.6, tint: "#f4ffea" },
  ],

  "common-tree-5": [
    { x: -4.25, z: -4.15, scale: 0.21, rotationY: 0.8, tint: "#f4ffea" },
    { x: -4.55, z: 3.35, scale: 0.19, rotationY: 2.5, tint: "#fffce8" },
    { x: 0.95, z: 4.45, scale: 0.19, rotationY: 5.1, tint: "#eefce8" },
  ],

  "pine-5": [
    { x: -1.85, z: -4.95, scale: 0.21, rotationY: 0.5 },
    { x: 2.15, z: -4.35, scale: 0.23, rotationY: 2.2 },
    { x: 5.15, z: -2.05, scale: 0.22, rotationY: 3.8 },
    { x: 4.05, z: -4.65, scale: 0.24, rotationY: 5.4 },
  ],

  "bush-common": [
    { x: -5.05, z: 1.45, scale: 0.38, rotationY: 0.6 },
    { x: -3.05, z: 3.55, scale: 0.32, rotationY: 2.1 },
    { x: -1.35, z: -4.0, scale: 0.35, rotationY: 3.7 },
    { x: 4.25, z: -1.65, scale: 0.33, rotationY: 5.0 },
    { x: -0.35, z: 4.65, scale: 0.31, rotationY: 1.4 },
    { x: 5.35, z: -0.85, scale: 0.32, rotationY: 4.2 },
  ],

  "bush-common-flowers": [
    { x: -0.85, z: 3.35, scale: 0.34, rotationY: 0.9 },
    { x: 2.55, z: -0.15, scale: 0.33, rotationY: 2.4 },
    { x: 0.05, z: -0.75, scale: 0.3, rotationY: 4.0 },
    { x: 4.6, z: -2.15, scale: 0.32, rotationY: 5.5 },
    { x: -5.65, z: -0.65, scale: 0.31, rotationY: 1.8 },
  ],

  "grass-short": [
    { x: -4.95, z: 0.95, scale: 0.22, rotationY: 0.3 },
    { x: -4.35, z: -0.85, scale: 0.2, rotationY: 1.4 },
    { x: -3.15, z: -4.5, scale: 0.21, rotationY: 0.9 },
    { x: -1.05, z: -3.45, scale: 0.2, rotationY: 3.3 },
    { x: 0.4, z: -3.45, scale: 0.21, rotationY: 4.1 },
    { x: 1.75, z: -3.65, scale: 0.22, rotationY: 5.2 },
    { x: 4.55, z: -1.35, scale: 0.2, rotationY: 2.8 },
    { x: 2.8, z: 0.45, scale: 0.19, rotationY: 0.5 },
    { x: 1.95, z: 2.55, scale: 0.19, rotationY: 3.9 },
    { x: 0.35, z: 3.65, scale: 0.21, rotationY: 4.7 },
    { x: -1.95, z: 3.85, scale: 0.2, rotationY: 2.0 },
    { x: -3.9, z: 3.55, scale: 0.21, rotationY: 5.6 },
    { x: -5.0, z: 2.25, scale: 0.2, rotationY: 1.7 },
    { x: -0.6, z: 2.5, scale: 0.18, rotationY: 3.1 },
    // Expanded outer meadow dressing (Phase 5.2C.7 — 0 extra draw calls)
    { x: -1.15, z: 4.75, scale: 0.2, rotationY: 0.6 },
    { x: 2.05, z: 3.95, scale: 0.19, rotationY: 2.3 },
    { x: 0.25, z: 4.85, scale: 0.21, rotationY: 4.0 },
    { x: -5.65, z: -0.15, scale: 0.2, rotationY: 1.2 },
    { x: -5.25, z: -3.15, scale: 0.2, rotationY: 3.5 },
    { x: 0.65, z: -4.95, scale: 0.21, rotationY: 5.1 },
    { x: 3.35, z: -4.95, scale: 0.2, rotationY: 2.7 },
  ],

  "flower-group": [
    { x: -2.45, z: 3.1, scale: 0.2, rotationY: 0.4 },
    { x: 2.35, z: 1.5, scale: 0.21, rotationY: 1.8 },
    { x: 0.15, z: -0.35, scale: 0.19, rotationY: 3.2 },
    { x: 0.85, z: 2.1, scale: 0.19, rotationY: 4.5 },
    { x: -1.95, z: -1.45, scale: 0.18, rotationY: 5.7 },
    { x: 4.1, z: -1.85, scale: 0.18, rotationY: 2.5 },
    // Subtle outer meadow pops keeping central paths wide open
    { x: -0.65, z: 4.35, scale: 0.19, rotationY: 1.1 },
    { x: -5.35, z: -0.55, scale: 0.18, rotationY: 3.8 },
  ],

  "rock-medium-1": [
    { x: -5.45, z: 2.05, scale: 0.23, rotationY: 0.5 },
    { x: 5.15, z: -0.35, scale: 0.24, rotationY: 2.3 },
    { x: 0.45, z: -3.0, scale: 0.2, rotationY: 4.1 },
  ],

  "rock-medium-2": [
    { x: -2.45, z: 4.35, scale: 0.22, rotationY: 1.2 },
    { x: 1.85, z: 4.25, scale: 0.21, rotationY: 3.6 },
    { x: 4.85, z: -1.25, scale: 0.19, rotationY: 5.2 },
    { x: -5.85, z: -1.15, scale: 0.19, rotationY: 0.7 },
  ],

  "rock-path-small": [
    { x: -1.65, z: 1.45, scale: 0.56, rotationY: 1.1, offsetY: 0.01 },
    { x: -0.85, z: 0.15, scale: 0.54, rotationY: 0.35, offsetY: 0.01 },
    { x: 2.25, z: 1.75, scale: 0.52, rotationY: 1.3, offsetY: 0.01 },
    { x: -1.35, z: -0.95, scale: 0.5, rotationY: 0.5, offsetY: 0.01 },
  ],

  "pebble-round": [
    { x: 2.85, z: 3.15, scale: 0.62, rotationY: 0.4, offsetY: 0.01 },
    { x: 2.55, z: 3.5, scale: 0.54, rotationY: 2.1, offsetY: 0.01 },
    { x: 2.2, z: 3.85, scale: 0.66, rotationY: 3.5, offsetY: 0.01 },
    { x: 4.85, z: 0.55, scale: 0.58, rotationY: 1.2, offsetY: 0.01 },
    { x: 5.25, z: 0.15, scale: 0.52, rotationY: 4.4, offsetY: 0.01 },
    { x: -3.25, z: 4.15, scale: 0.58, rotationY: 0.8, offsetY: 0.01 },
    { x: 1.15, z: 4.45, scale: 0.64, rotationY: 2.9, offsetY: 0.01 },
    { x: -5.35, z: 1.25, scale: 0.56, rotationY: 5.0, offsetY: 0.01 },
    // Shoreline pebble clusters along expanded sandy rim
    { x: -1.45, z: 5.15, scale: 0.6, rotationY: 1.4, offsetY: 0.01 },
    { x: 0.15, z: 5.35, scale: 0.56, rotationY: 3.2, offsetY: 0.01 },
    { x: -5.75, z: 0.35, scale: 0.62, rotationY: 2.1, offsetY: 0.01 },
    { x: -4.15, z: -4.85, scale: 0.58, rotationY: 4.7, offsetY: 0.01 },
  ],
};
