/**
 * Pure Layer D environmental storytelling details for the Starter Island.
 * Restrained driftwood logs on the sandy beach & small wooden trail markers
 * placed clear of every landmark, discovery, path ribbon, and fox stopping pad.
 */
export type DriftwoodDef = {
  x: number;
  z: number;
  length: number;
  radius: number;
  rotationY: number;
};

export type TrailMarkerDef = {
  x: number;
  z: number;
  rotationY: number;
  accent: string;
};

export const SHORELINE_DRIFTWOOD: DriftwoodDef[] = [
  { x: -1.05, z: 5.45, length: 0.92, radius: 0.075, rotationY: 0.42 },
  { x: 1.65, z: 5.15, length: 0.78, radius: 0.068, rotationY: -0.65 },
  { x: -5.85, z: -2.65, length: 0.84, radius: 0.07, rotationY: 1.15 },
];

export const MEADOW_TRAIL_MARKERS: TrailMarkerDef[] = [
  // Restrained painted signpost markers near trail forks (warm storybook colors)
  { x: -1.35, z: 1.25, rotationY: 0.48, accent: "#fb4616" }, // toward Cottage
  { x: 0.05, z: -0.15, rotationY: -0.35, accent: "#f5a623" }, // toward Garden / Hill
];
