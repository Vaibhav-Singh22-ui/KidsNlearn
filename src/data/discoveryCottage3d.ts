/**
 * Pure 3D data definition for the modular Discovery Cottage (Layer D).
 * Zero React, Three.js, or learning/activity coupling.
 * All coordinates are expressed in Quaternius Medieval Village modular units
 * (2x2 bay = 4.0m x 4.0m wall grid, wall height = 3.0m) before uniform scale.
 */
export type CottagePartId =
  | "wall-straight"
  | "wall-door-round"
  | "wall-window-flat2"
  | "corner-wood"
  | "door-1-round"
  | "door-frame-round"
  | "window-wide-flat1"
  | "window-shutters-flat-open"
  | "roof-round-4x4"
  | "roof-front-4"
  | "prop-chimney-2"
  | "prop-vine-1"
  | "prop-fence-single";

export type CottagePiecePlacement = {
  part: CottagePartId;
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
};

export type CottageMaterialRule = {
  metalness?: number;
  roughness?: number;
  color?: string;
  emissive?: string;
  emissiveIntensity?: number;
  alphaTest?: number;
  forceOpaque?: boolean;
  doubleSided?: boolean;
};

export const COTTAGE_MODEL_PATHS: Record<CottagePartId, string> = {
  "wall-straight": "/models/village/Wall_Plaster_Straight.gltf",
  "wall-door-round": "/models/village/Wall_Plaster_Door_Round.gltf",
  "wall-window-flat2": "/models/village/Wall_Plaster_Window_Wide_Flat2.gltf",
  "corner-wood": "/models/village/Corner_Exterior_Wood.gltf",
  "door-1-round": "/models/village/Door_1_Round.gltf",
  "door-frame-round": "/models/village/DoorFrame_Round_WoodDark.gltf",
  "window-wide-flat1": "/models/village/Window_Wide_Flat1.gltf",
  "window-shutters-flat-open": "/models/village/WindowShutters_Wide_Flat_Open.gltf",
  "roof-round-4x4": "/models/village/Roof_RoundTiles_4x4.gltf",
  "roof-front-4": "/models/village/Roof_Front_Brick4.gltf",
  "prop-chimney-2": "/models/village/Prop_Chimney2.gltf",
  "prop-vine-1": "/models/village/Prop_Vine1.gltf",
  "prop-fence-single": "/models/village/Prop_WoodenFence_Single.gltf",
};

/**
 * Material corrections derived directly from inspecting Medieval Village glTF files:
 * - MI_Plaster & MI_RockTrim export metallicFactor=1 -> force metalness=0 for warm matte walls.
 * - MI_WindowGlass exports BLEND transparency -> replace with warm sunlit opaque storybook glow.
 * - MI_Vine uses a greyscale RGBA leaf mask -> tint lush meadow green with alphaTest cutout.
 */
export const COTTAGE_MATERIAL_RULES: Record<string, CottageMaterialRule> = {
  MI_Plaster: { metalness: 0, roughness: 0.92, forceOpaque: true },
  MI_RockTrim: { metalness: 0, roughness: 0.94, forceOpaque: true },
  MI_UnevenBrick: { metalness: 0, roughness: 0.94, forceOpaque: true },
  MI_WoodTrim: { metalness: 0, roughness: 0.88, forceOpaque: true },
  MI_WoodTrim_Wear: { metalness: 0, roughness: 0.88, forceOpaque: true },
  MI_RoundTiles: {
    metalness: 0,
    roughness: 0.78,
    forceOpaque: true,
    emissive: "#a63814",
    emissiveIntensity: 0.14,
  },
  MI_WindowGlass: {
    metalness: 0,
    roughness: 0.3,
    forceOpaque: true,
    color: "#ffe496",
    emissive: "#f5a623",
    emissiveIntensity: 0.34,
  },
  MI_Vine: {
    metalness: 0,
    roughness: 0.86,
    alphaTest: 0.35,
    doubleSided: true,
    color: "#5aa836",
    emissive: "#3e7d22",
    emissiveIntensity: 0.16,
  },
};

export const DISCOVERY_COTTAGE_TRANSFORM = {
  /** Uniform scale: 4m wall bay -> 1.52m, roof peak -> ~2.56m (fits ISLAND_FIT_POINTS) */
  scale: 0.38,
  /** Angled gently toward the fox hub & default southeast camera for a 3/4 storybook view */
  rotationY: 0.42,
  /** Small stone plinth height seating the walls smoothly on the terrain pad */
  plinthHeight: 0.12,
};

/**
 * 2x2-bay cozy storybook cottage assembly (wall footprint X=[-2,2], Z=[-2,2], height=3.0).
 * Front doorway faces +Z toward the meadow hub and wishing well.
 */
export const DISCOVERY_COTTAGE_PIECES: CottagePiecePlacement[] = [
  // Front wall (+Z): arched doorway bay (left) + warm sunlit window bay (right)
  { part: "wall-door-round", position: [-1, 0, 2] },
  { part: "door-frame-round", position: [-1, 0, 2] },
  // Door_1_Round raw mesh X runs [-0.046, 1.074] (center +0.514) -> offset -1.514 to center in arch
  { part: "door-1-round", position: [-1.514, 0, 2.02] },
  { part: "wall-window-flat2", position: [1, 0, 2] },
  { part: "window-wide-flat1", position: [1, 0, 2] },
  { part: "window-shutters-flat-open", position: [1, 0, 2] },

  // Back wall (-Z)
  { part: "wall-straight", position: [-1, 0, -2], rotationY: Math.PI },
  { part: "wall-straight", position: [1, 0, -2], rotationY: Math.PI },

  // Right wall (+X, clearly visible in default 3/4 view): cozy side window + straight wall
  { part: "wall-window-flat2", position: [2, 0, 1], rotationY: Math.PI / 2 },
  { part: "window-wide-flat1", position: [2, 0, 1], rotationY: Math.PI / 2 },
  { part: "window-shutters-flat-open", position: [2, 0, 1], rotationY: Math.PI / 2 },
  { part: "wall-straight", position: [2, 0, -1], rotationY: Math.PI / 2 },

  // Left wall (-X)
  { part: "wall-straight", position: [-2, 0, 1], rotationY: -Math.PI / 2 },
  { part: "wall-straight", position: [-2, 0, -1], rotationY: -Math.PI / 2 },

  // Four corner timber posts
  { part: "corner-wood", position: [-2, 0, 2] },
  { part: "corner-wood", position: [2, 0, 2] },
  { part: "corner-wood", position: [-2, 0, -2] },
  { part: "corner-wood", position: [2, 0, -2] },

  // Front & back gables + overhanging terracotta round-tile roof (ridge along Z)
  { part: "roof-front-4", position: [0, 3.0, 2.0] },
  { part: "roof-front-4", position: [0, 3.0, -2.0], rotationY: Math.PI },
  { part: "roof-round-4x4", position: [0, 3.0, 0] },

  // Cozy stone chimney peeking through the back-right roof slope
  { part: "prop-chimney-2", position: [1.15, 3.2, -0.85] },

  // Lush storybook ivy vines draping beside the door & right wall
  { part: "prop-vine-1", position: [0.05, 2.25, 2.12] },
  { part: "prop-vine-1", position: [2.12, 2.25, -0.85], rotationY: Math.PI / 2 },

  // Welcoming low timber fence beside the front porch
  { part: "prop-fence-single", position: [-1.45, 0, 2.85], scale: 0.72, rotationY: 0.08 },
];
