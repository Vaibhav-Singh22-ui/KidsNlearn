import type { ModularPiecePlacement } from "@/features/world3d/environment/ModularLandmark3D";

/**
 * Pure 3D composition data for the organic Color Garden (Layer D).
 * Zero React, Three.js, or learning/activity imports.
 *
 * Phase 5.2C.8 redesign — eliminates all square/rectangular Minecraft-style borders:
 * - Zero rectilinear Prop_ExteriorBorder_Straight1 / Corner stone boxes!
 * - Zero rigid straight back-wall fence!
 * - Natural curved drifts of Bush_Common, Bush_Common_Flowers, Fern_1, Flower_3_Group,
 *   Flower_3_Single, Flower_4_Single, Clover_1, Plant_1, Plant_7, Grass_Common_Tall,
 *   Grass_Common_Short, and organic river stones/pebbles weaving into the meadow.
 * - Preserves wide open breathing space around the marigold arch, 4 shape sculptures,
 *   flower cart, butterflies discovery, and fox approach (-X/+Z).
 */
export const COLOR_GARDEN_PIECES: ModularPiecePlacement[] = [
  // Organic rounded stepping stones welcoming the fox from the meadow path (-X/+Z)
  {
    url: "/models/nature/RockPath_Round_Small_1.gltf",
    position: [-0.96, 0.012, 0.72],
    rotation: [0, 0.88, 0],
    scale: 0.4,
    kind: "nature",
  },
  {
    url: "/models/nature/Pebble_Round_1.gltf",
    position: [-0.52, 0.012, 1.08],
    rotation: [0, 1.9, 0],
    scale: 0.56,
    kind: "nature",
  },
  {
    url: "/models/nature/Pebble_Round_2.gltf",
    position: [-0.14, 0.012, 1.18],
    rotation: [0, 0.4, 0],
    scale: 0.52,
    kind: "nature",
  },

  // Charming wooden flower cart tucked naturally along the curved NE garden edge
  {
    url: "/models/village/Prop_Wagon.gltf",
    position: [1.34, 0.0, -0.78],
    rotation: [0, -1.12, 0],
    scale: 0.27,
    kind: "village",
  },

  // Single gently angled rustic fence accent tucked beside the NW shrub (NOT a rigid box wall!)
  {
    url: "/models/village/Prop_WoodenFence_Extension1.gltf",
    position: [-0.92, 0.0, -1.32],
    rotation: [0, 0.58, 0],
    scale: 0.46,
    kind: "village",
  },

  // Anchor shrubs forming an organic crescent behind the garden (varied sizes & rotations)
  {
    url: "/models/nature/Bush_Common.gltf",
    position: [-1.24, 0.0, -0.78],
    rotation: [0, 1.1, 0],
    scale: 0.34,
    kind: "nature",
  },
  {
    url: "/models/nature/Bush_Common_Flowers.gltf",
    position: [-0.62, 0.0, -1.24],
    rotation: [0, 2.6, 0],
    scale: 0.31,
    kind: "nature",
  },
  {
    url: "/models/nature/Bush_Common_Flowers.gltf",
    position: [0.58, 0.0, -1.18],
    rotation: [0, 0.4, 0],
    scale: 0.28,
    kind: "nature",
  },
  {
    url: "/models/nature/Bush_Common_Flowers.gltf",
    position: [1.28, 0.0, 0.08],
    rotation: [0, 4.1, 0],
    scale: 0.3,
    kind: "nature",
  },

  // Irregular curved west botanical drift (medium ferns & plants -> bright varied blooms)
  {
    url: "/models/nature/Fern_1.gltf",
    position: [-1.42, 0.0, -0.32],
    rotation: [0, 0.9, 0],
    scale: 0.072,
    kind: "nature",
  },
  {
    url: "/models/nature/Flower_3_Group.gltf",
    position: [-1.26, 0.0, 0.16],
    rotation: [0, 0.35, 0],
    scale: 0.21,
    kind: "nature",
  },
  {
    url: "/models/nature/Flower_4_Single.gltf",
    position: [-1.05, 0.0, -0.22],
    rotation: [0, 2.4, 0],
    scale: 0.19,
    kind: "nature",
  },
  {
    url: "/models/nature/Flower_3_Single.gltf",
    position: [-1.18, 0.0, -0.46],
    rotation: [0, 4.1, 0],
    scale: 0.22,
    kind: "nature",
  },
  {
    url: "/models/nature/Clover_1.gltf",
    position: [-1.02, 0.0, 0.32],
    rotation: [0, 1.4, 0],
    scale: 0.25,
    kind: "nature",
  },
  {
    url: "/models/nature/Plant_7.gltf",
    position: [-1.38, 0.0, 0.44],
    rotation: [0, 3.2, 0],
    scale: 0.28,
    kind: "nature",
  },

  // Rear meadow sweep behind the marigold archway (soft natural depth, never blocking arch)
  {
    url: "/models/nature/Grass_Common_Tall.gltf",
    position: [-0.18, 0.0, -1.36],
    rotation: [0, 1.7, 0],
    scale: 0.18,
    kind: "nature",
  },
  {
    url: "/models/nature/Plant_1.gltf",
    position: [0.18, 0.0, -1.24],
    rotation: [0, 4.8, 0],
    scale: 0.24,
    kind: "nature",
  },
  {
    url: "/models/nature/Flower_3_Group.gltf",
    position: [0.92, 0.0, -0.96],
    rotation: [0, 2.9, 0],
    scale: 0.18,
    kind: "nature",
  },
  {
    url: "/models/nature/Fern_1.gltf",
    position: [-0.95, 0.0, -1.04],
    rotation: [0, 5.1, 0],
    scale: 0.068,
    kind: "nature",
  },

  // Irregular curved east-to-southeast botanical drift blending into meadow
  {
    url: "/models/nature/Flower_4_Single.gltf",
    position: [1.14, 0.0, 0.56],
    rotation: [0, 1.6, 0],
    scale: 0.2,
    kind: "nature",
  },
  {
    url: "/models/nature/Flower_3_Group.gltf",
    position: [0.76, 0.0, 0.98],
    rotation: [0, 3.8, 0],
    scale: 0.18,
    kind: "nature",
  },
  {
    url: "/models/nature/Flower_3_Single.gltf",
    position: [1.08, 0.0, -0.34],
    rotation: [0, 0.7, 0],
    scale: 0.2,
    kind: "nature",
  },
  {
    url: "/models/nature/Clover_1.gltf",
    position: [0.94, 0.0, -0.14],
    rotation: [0, 2.3, 0],
    scale: 0.26,
    kind: "nature",
  },
  {
    url: "/models/nature/Plant_1.gltf",
    position: [1.32, 0.0, 0.48],
    rotation: [0, 0.5, 0],
    scale: 0.22,
    kind: "nature",
  },
  {
    url: "/models/nature/Plant_7.gltf",
    position: [0.36, 0.0, 1.18],
    rotation: [0, 2.1, 0],
    scale: 0.26,
    kind: "nature",
  },
  {
    url: "/models/nature/Grass_Common_Tall.gltf",
    position: [1.46, 0.0, -0.22],
    rotation: [0, 3.5, 0],
    scale: 0.17,
    kind: "nature",
  },
  {
    url: "/models/nature/Grass_Common_Short.gltf",
    position: [1.18, 0.0, 0.88],
    rotation: [0, 5.4, 0],
    scale: 0.17,
    kind: "nature",
  },
  {
    url: "/models/nature/Grass_Common_Short.gltf",
    position: [-1.42, 0.0, -0.02],
    rotation: [0, 0.8, 0],
    scale: 0.17,
    kind: "nature",
  },

  // Scattered organic mossy rocks & river pebbles softening the perimeter
  {
    url: "/models/nature/Rock_Medium_2.gltf",
    position: [1.46, -0.03, -0.44],
    rotation: [0, 2.2, 0],
    scale: 0.13,
    kind: "nature",
  },
  {
    url: "/models/nature/Rock_Medium_1.gltf",
    position: [-1.48, -0.04, -0.96],
    rotation: [0, 0.7, 0],
    scale: 0.12,
    kind: "nature",
  },
  {
    url: "/models/nature/Pebble_Round_1.gltf",
    position: [0.96, 0.01, 0.96],
    rotation: [0, 4.4, 0],
    scale: 0.44,
    kind: "nature",
  },
  {
    url: "/models/nature/Pebble_Round_2.gltf",
    position: [-1.12, 0.01, 0.62],
    rotation: [0, 1.8, 0],
    scale: 0.42,
    kind: "nature",
  },
];
