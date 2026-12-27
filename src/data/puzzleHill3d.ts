import type { ModularPiecePlacement } from "@/features/world3d/environment/ModularLandmark3D";

/**
 * Pure 3D composition data for Puzzle Hill (Layer D).
 * Zero React, Three.js, or learning/activity imports.
 *
 * Phase 5.2C.7 refinement:
 * - Welcoming hilltop stone-arch sanctuary grounded with natural mossy rock shoulders
 * - Asymmetric trailing vines on both shoulders of the stone archway
 * - Restrained ferns, clover, wildflowers, bricks & curved terrace border
 * - Preserves clear sightline to the archway & mystery gem, signpost, and Coming Soon status.
 */
export const PUZZLE_HILL_PIECES: ModularPiecePlacement[] = [
  // Iconic sculpted stone archway crowning Puzzle Hill
  {
    url: "/models/village/DoorFrame_Round_Brick.gltf",
    position: [0.0, 0.0, -0.18],
    rotation: [0, -0.32, 0],
    scale: 0.62,
    kind: "village",
  },
  // Asymmetric trailing ivy framing the stone arch gently
  {
    url: "/models/village/Prop_Vine2.gltf",
    position: [-0.46, 1.18, 0.04],
    rotation: [0, -0.32, 0],
    scale: 0.36,
    kind: "village",
  },
  {
    url: "/models/village/Prop_Vine2.gltf",
    position: [0.42, 0.92, -0.12],
    rotation: [0, 2.75, 0],
    scale: 0.28,
    kind: "village",
  },

  // Curved warm-stone terrace border embracing the hilltop overlook
  {
    url: "/models/village/Prop_ExteriorBorder_Straight1.gltf",
    position: [-0.74, 0.0, 0.56],
    rotation: [0, 0.55, 0],
    scale: 0.44,
    kind: "village",
  },
  {
    url: "/models/village/Prop_ExteriorBorder_Straight1.gltf",
    position: [0.7, 0.0, 0.44],
    rotation: [0, -0.42, 0],
    scale: 0.44,
    kind: "village",
  },

  // Clear stepping-stone approach connecting upper bridge trail to the arch threshold
  {
    url: "/models/nature/RockPath_Round_Small_1.gltf",
    position: [-0.32, 0.012, 0.78],
    rotation: [0, 0.55, 0],
    scale: 0.42,
    kind: "nature",
  },
  {
    url: "/models/village/Prop_Brick1.gltf",
    position: [-0.78, 0.04, 0.25],
    rotation: [0, 0.3, 0],
    scale: 0.65,
    kind: "village",
  },
  {
    url: "/models/village/Prop_Brick2.gltf",
    position: [0.64, 0.04, 0.14],
    rotation: [0, 1.1, 0],
    scale: 0.68,
    kind: "village",
  },
  {
    url: "/models/village/Prop_Brick1.gltf",
    position: [0.28, 0.03, -0.78],
    rotation: [0, 1.85, 0],
    scale: 0.58,
    kind: "village",
  },

  // Natural mossy rock shoulders anchoring the archway into the hillside
  {
    url: "/models/nature/Rock_Medium_2.gltf",
    position: [0.88, -0.02, -0.34],
    rotation: [0, 2.4, 0],
    scale: 0.19,
    kind: "nature",
  },
  {
    url: "/models/nature/Rock_Medium_1.gltf",
    position: [-0.94, -0.04, -0.44],
    rotation: [0, 0.9, 0],
    scale: 0.17,
    kind: "nature",
  },
  {
    url: "/models/nature/Rock_Medium_2.gltf",
    position: [-0.15, -0.06, -0.92],
    rotation: [0, 4.1, 0],
    scale: 0.16,
    kind: "nature",
  },

  // Soft ferns, clover, moss-like plants & wildflowers around the stone base
  {
    url: "/models/nature/Fern_1.gltf",
    position: [-0.78, 0.0, -0.68],
    rotation: [0, 0.85, 0],
    scale: 0.072,
    kind: "nature",
  },
  {
    url: "/models/nature/Clover_1.gltf",
    position: [0.58, 0.0, -0.64],
    rotation: [0, 2.4, 0],
    scale: 0.25,
    kind: "nature",
  },
  {
    url: "/models/nature/Plant_1.gltf",
    position: [0.76, 0.0, 0.06],
    rotation: [0, 1.7, 0],
    scale: 0.22,
    kind: "nature",
  },
  {
    url: "/models/nature/Plant_7.gltf",
    position: [-0.52, 0.0, -0.78],
    rotation: [0, 3.6, 0],
    scale: 0.26,
    kind: "nature",
  },
  {
    url: "/models/nature/Flower_3_Single.gltf",
    position: [-0.84, 0.0, 0.04],
    rotation: [0, 0.5, 0],
    scale: 0.19,
    kind: "nature",
  },
  {
    url: "/models/nature/Flower_4_Single.gltf",
    position: [0.88, 0.0, -0.08],
    rotation: [0, 2.9, 0],
    scale: 0.17,
    kind: "nature",
  },
  {
    url: "/models/nature/Grass_Common_Short.gltf",
    position: [0.46, 0.0, -0.78],
    rotation: [0, 2.8, 0],
    scale: 0.18,
    kind: "nature",
  },
  {
    url: "/models/nature/Pebble_Round_1.gltf",
    position: [-0.52, 0.01, 0.52],
    rotation: [0, 1.3, 0],
    scale: 0.48,
    kind: "nature",
  },
  {
    url: "/models/nature/Pebble_Round_2.gltf",
    position: [0.44, 0.01, 0.46],
    rotation: [0, 3.9, 0],
    scale: 0.42,
    kind: "nature",
  },
];
