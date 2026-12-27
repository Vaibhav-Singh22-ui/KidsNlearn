/**
 * Pure 3D data definition for the Story Treehouse (Layer D).
 * Zero React, Three.js, or learning/activity coupling.
 *
 * Visually distinct from Discovery Cottage:
 * - Perched inside a living oak (reuses cached CommonTree_3 from /models/nature/)
 * - Warm all-timber plank cabin, wrap-around cross-rail viewing deck, open timber arch,
 *   sloped wooden shingle roof, rounded glowing windows, diagonal braces, climbing stairs,
 *   hanging vines, storybook crate, and swaying marigold lantern.
 * - Reuses 100% of existing village/nature textures (0.00 MB extra GPU VRAM).
 */
export type TreehousePartId =
  | "floor-wood-light"
  | "floor-wood-dark"
  | "prop-support"
  | "roof-support-2"
  | "balcony-cross-straight"
  | "balcony-cross-corner"
  | "roof-wooden-2x1"
  | "roof-wooden-2x1-middle"
  | "stair-simple"
  | "wall-arch"
  | "window-thin-round-1"
  | "door-1-round"
  | "prop-vine-2"
  | "prop-crate";

export type TreehousePiecePlacement = {
  part: TreehousePartId;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
};

export const TREEHOUSE_MODEL_PATHS: Record<TreehousePartId, string> = {
  "floor-wood-light": "/models/village/Floor_WoodLight.gltf",
  "floor-wood-dark": "/models/village/Floor_WoodDark.gltf",
  "prop-support": "/models/village/Prop_Support.gltf",
  "roof-support-2": "/models/village/Roof_Support2.gltf",
  "balcony-cross-straight": "/models/village/Balcony_Cross_Straight.gltf",
  "balcony-cross-corner": "/models/village/Balcony_Cross_Corner.gltf",
  "roof-wooden-2x1": "/models/village/Roof_Wooden_2x1.gltf",
  "roof-wooden-2x1-middle": "/models/village/Roof_Wooden_2x1_Middle.gltf",
  "stair-simple": "/models/village/Stair_Interior_Simple.gltf",
  "wall-arch": "/models/village/Wall_Arch.gltf",
  "window-thin-round-1": "/models/village/Window_Thin_Round1.gltf",
  "door-1-round": "/models/village/Door_1_Round.gltf",
  "prop-vine-2": "/models/village/Prop_Vine2.gltf",
  "prop-crate": "/models/village/Prop_Crate.gltf",
};

export const TREEHOUSE_HERO_TREE_PATH = "/models/nature/CommonTree_3.gltf";

export const STORY_TREEHOUSE_TRANSFORM = {
  /** Uniform scale for modular village treehouse pieces */
  scale: 0.36,
  /** Platform height matching Stair_Interior_Simple (3.025 * 0.36 ≈ 1.09m) */
  deckHeight: 1.09,
  /** Gentle angle toward the meadow hub & fox without hiding the front staircase */
  rotationY: 0.28,
  /** Cached living oak trunk & crown placed right behind the reading cabin */
  heroTree: {
    position: [-0.28, -0.02, -0.62] as [number, number, number],
    rotationY: 0.85,
    scale: 0.44,
  },
  /** Hanging marigold lantern anchor under the wooden porch eave */
  lanternPosition: [-0.62, 1.56, 0.86] as [number, number, number],
};

/**
 * Modular pieces expressed in Quaternius units relative to the raised platform origin (y = 0 at deck surface).
 * Scaled uniformly by STORY_TREEHOUSE_TRANSFORM.scale (0.36).
 */
export const STORY_TREEHOUSE_PIECES: TreehousePiecePlacement[] = [
  // Raised 2x2 light-oak platform deck (world 1.44m x 1.44m)
  { part: "floor-wood-light", position: [-1, 0, -1] },
  { part: "floor-wood-light", position: [1, 0, -1] },
  { part: "floor-wood-light", position: [-1, 0, 1] },
  { part: "floor-wood-light", position: [1, 0, 1] },

  // Diagonal timber knee-braces tying the deck underside to the hero trunk & stilts
  {
    part: "prop-support",
    position: [-1.15, -2.92, -0.95],
    rotation: [0, 0, 0],
  },
  {
    part: "prop-support",
    position: [1.15, -2.92, -0.95],
    rotation: [0, 0, 0],
  },

  // Wrap-around cross-rail viewing balcony (front-right left open for staircase arrival)
  { part: "balcony-cross-corner", position: [-1, 0, 1], rotation: [0, Math.PI, 0] },
  { part: "balcony-cross-corner", position: [-1, 0, -1], rotation: [0, Math.PI / 2, 0] },
  { part: "balcony-cross-straight", position: [1, 0, -1], rotation: [0, Math.PI, 0] },
  { part: "balcony-cross-straight", position: [1, 0, 1], rotation: [0, Math.PI / 2, 0] },

  // All-timber reading nook cabin (reuses Floor_WoodDark stood vertically for plank walls!)
  // Rear wall (-Z)
  { part: "floor-wood-dark", position: [0, 1.0, -1.05], rotation: [Math.PI / 2, 0, 0], scale: [1.05, 1, 1.05] },
  // Left wall (-X)
  { part: "floor-wood-dark", position: [-1.05, 1.0, 0], rotation: [Math.PI / 2, 0, Math.PI / 2], scale: [1.05, 1, 1.05] },
  // Right wall (+X) with rounded lookout window
  { part: "floor-wood-dark", position: [1.05, 1.0, 0], rotation: [Math.PI / 2, 0, Math.PI / 2], scale: [1.05, 1, 1.05] },
  { part: "window-thin-round-1", position: [1.08, -0.35, -0.05], rotation: [0, Math.PI / 2, 0], scale: 0.78 },
  // Front wall (+Z) with cozy arched timber door & small rounded reading window
  { part: "floor-wood-dark", position: [0, 1.0, 1.05], rotation: [Math.PI / 2, 0, 0], scale: [1.05, 1, 1.05] },
  { part: "door-1-round", position: [-0.25, 0.0, 1.1], scale: 0.78 },
  { part: "window-thin-round-1", position: [-0.66, -0.38, 1.12], scale: 0.62 },

  // Airy front porch timber arch & decorative roof knee braces
  { part: "wall-arch", position: [0, 0, 1.88], scale: [1.02, 0.74, 1] },
  { part: "roof-support-2", position: [-1.02, 2.02, 1.12] },
  { part: "roof-support-2", position: [1.02, 2.02, 1.12] },

  // Distinctive low-pitched wooden shingle gable roof (NOT terracotta cottage tiles!)
  { part: "roof-wooden-2x1", position: [0, 2.02, 0.0], scale: [1.26, 0.96, 1.18] },
  { part: "roof-wooden-2x1", position: [0, 2.02, 0.0], rotation: [0, Math.PI, 0], scale: [1.26, 0.96, 1.18] },
  { part: "roof-wooden-2x1-middle", position: [0, 2.02, 0.0], scale: [1.26, 0.96, 0.9] },

  // Safe wooden climbing staircase from front-right deck down to the meadow pad
  // Raw Stair_Interior_Simple climbs from Z=+0.035 (bottom, Y=0) to Z=-4.585 (top, Y=3.025)
  // At Z=4.55 & scaleZ=0.56: top sits flush at Z=+1.98 (deck edge), bottom lands at Z=+4.57 (ground!)
  {
    part: "stair-simple",
    position: [0.95, -3.028, 4.55],
    rotation: [0, 0, 0],
    scale: [0.58, 1.0, 0.56],
  },

  // Charming story crate on the viewing deck & trailing green ivy vines
  { part: "prop-crate", position: [-1.42, 0.0, 1.32], rotation: [0, 0.35, 0], scale: 0.62 },
  { part: "prop-vine-2", position: [-1.32, 1.08, 1.98], scale: 0.68 },
  { part: "prop-vine-2", position: [1.14, 1.95, 0.65], rotation: [0, Math.PI / 2, 0], scale: 0.62 },
];
