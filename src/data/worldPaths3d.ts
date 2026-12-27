/**
 * Pure Layer D path-network data for the Starter Island.
 * Zero React, Three.js, or learning/activity imports so future islands, branches,
 * loops, and interactive pathside objects can reuse the exact same schema.
 */
export type WorldPathStyle = "main-earth" | "secondary-trail" | "stone-earth";

export type WorldPathDef = {
  id: string;
  label: string;
  style: WorldPathStyle;
  /** Nominal path width in meters (gentle organic variation applied at render time) */
  width: number;
  /** 2D [x, z] control points forming a Catmull-Rom curve over terrain */
  controlPoints: [number, number][];
  closed?: boolean;
  /** Smooth curve sample resolution along arc length */
  segments: number;
  /** Approximate spacing between sparse embedded flat stones (0 = earth only) */
  embeddedStoneSpacing: number;
  /** Approximate spacing between tiny edge pebbles */
  edgePebbleSpacing: number;
};

export type WorldPathStyleColors = {
  center: string;
  mid: string;
  edge: string;
  stone: string;
};

/** Warm storybook packed-earth tones contrasting cleanly with the sunlit green meadow. */
export const WORLD_PATH_STYLES: Record<WorldPathStyle, WorldPathStyleColors> = {
  "main-earth": {
    center: "#c79961",
    mid: "#b4864f",
    edge: "#8da35b",
    stone: "#d8c6a4",
  },
  "secondary-trail": {
    center: "#bd935c",
    mid: "#a87e4b",
    edge: "#829e56",
    stone: "#d0c2a5",
  },
  "stone-earth": {
    center: "#c19e6a",
    mid: "#ac8855",
    edge: "#86a159",
    stone: "#d1cbc0",
  },
};

/**
 * Complete walking-path network connecting all 5 Starter Island areas:
 * - hub-to-cottage:     SW packed-earth main trail -> Discovery Cottage porch
 * - hub-to-treehouse:   NW secondary woodland trail -> Story Treehouse stairs
 * - hub-to-puzzle-hill: NE winding earth+stone trail -> wooden bridge -> Puzzle Hill arch
 * - hub-to-dock:        SE clear earth trail -> Lagoon Dock entrance steps
 * - woodland-loop:      Irregular organic alternate loop weaving around outer meadow
 */
export const STARTER_ISLAND_PATHS: WorldPathDef[] = [
  {
    id: "hub-to-cottage",
    label: "Central Hub to Discovery Cottage",
    style: "main-earth",
    width: 0.84,
    segments: 30,
    embeddedStoneSpacing: 1.5,
    edgePebbleSpacing: 1.05,
    controlPoints: [
      [-0.45, 1.25],
      [-1.08, 1.55],
      [-1.85, 1.94],
      [-2.68, 2.52],
      [-3.42, 2.95],
    ],
  },
  {
    id: "hub-to-treehouse",
    label: "Central Hub to Story Treehouse",
    style: "secondary-trail",
    width: 0.66,
    segments: 28,
    embeddedStoneSpacing: 1.7,
    edgePebbleSpacing: 1.15,
    controlPoints: [
      [-0.45, 1.25],
      [-0.78, 0.45],
      [-1.12, -0.35],
      [-1.52, -0.94],
      [-1.92, -1.31],
    ],
  },
  {
    id: "hub-to-puzzle-hill",
    label: "Central Hub to Puzzle Hill",
    style: "stone-earth",
    width: 0.72,
    segments: 34,
    embeddedStoneSpacing: 0.95,
    edgePebbleSpacing: 1.05,
    controlPoints: [
      [-0.45, 1.25],
      [-0.12, 0.42],
      [0.35, -0.35],
      [1.05, -0.92],
      [1.62, -1.24],
      [1.86, -1.44],
      [2.05, -1.61],
    ],
  },
  {
    id: "puzzle-hill-upper-approach",
    label: "Bridge Landing to Puzzle Hill Arch",
    style: "stone-earth",
    width: 0.68,
    segments: 16,
    embeddedStoneSpacing: 0.78,
    edgePebbleSpacing: 0.9,
    controlPoints: [
      [3.0, -2.54],
      [3.24, -2.58],
      [3.48, -2.62],
    ],
  },
  {
    id: "hub-to-dock",
    label: "Central Hub to Lagoon Dock",
    style: "main-earth",
    width: 0.8,
    segments: 34,
    embeddedStoneSpacing: 1.55,
    edgePebbleSpacing: 1.05,
    controlPoints: [
      [-0.45, 1.25],
      [0.18, 1.74],
      [0.95, 2.16],
      [1.78, 2.12],
      [2.42, 1.84],
      [2.78, 1.6],
    ],
  },
  {
    id: "woodland-loop",
    label: "Outer Woodland Exploration Loop",
    style: "secondary-trail",
    width: 0.56,
    segments: 56,
    embeddedStoneSpacing: 2.0,
    edgePebbleSpacing: 1.3,
    closed: false,
    controlPoints: [
      [-2.15, 2.18],
      [-2.85, 1.05],
      [-3.55, 0.05],
      [-3.95, -1.1],
      [-3.35, -1.68],
      [-2.05, -1.45],
      [-0.95, -1.65],
      [0.05, -1.95],
      [1.15, -1.78],
      [1.78, -1.28],
    ],
  },
];
