/**
 * Pure adaptive camera framing calculator derived directly from the actual
 * Starter Island landmarks, discovery objects, shoreline, outer trees, and fox.
 *
 * Projects actual world points into camera space so ALL playable points stay
 * comfortably inside the viewport (|NDC| <= 0.88 horizontally, <= 0.82 vertically)
 * across desktop landscape, mobile landscape, tablet, and narrow mobile portrait
 * without shrinking the island unnecessarily into empty ocean.
 */

export type Vec3Tuple = [number, number, number];

export type CameraFramingResult = {
  fov: number;
  target: Vec3Tuple;
  position: Vec3Tuple;
  distance: number;
  minDistance: number;
  maxDistance: number;
  minPolarAngle: number;
  maxPolarAngle: number;
};

// Derived from actual mesh/terrain coordinates in worldLayout3d.ts, IslandTerrain.tsx,
// IslandLandmarks.tsx, and IslandProps.tsx (excluding distant background islets & clouds).
export const ISLAND_FIT_POINTS: { name: string; pos: Vec3Tuple }[] = [
  { name: "discovery-cottage-w", pos: [-4.4, 1.4, 2.0] },
  { name: "discovery-cottage-roof", pos: [-3.5, 2.75, 2.0] },
  { name: "discovery-cottage-front", pos: [-3.5, 0.9, 3.05] },
  { name: "story-treehouse-w", pos: [-3.95, 3.3, -2.8] },
  { name: "story-treehouse-top", pos: [-2.7, 5.1, -2.8] },
  { name: "story-treehouse-front", pos: [-2.7, 2.2, -1.6] },
  { name: "color-garden-e", pos: [2.5, 0.85, 0.65] },
  { name: "color-garden-top", pos: [1.15, 1.95, 0.07] },
  { name: "lagoon-dock-outer", pos: [5.0, 0.6, 3.2] },
  { name: "sailboat", pos: [6.4, 1.2, 3.85] },
  { name: "puzzle-hill-e", pos: [4.6, 2.1, -3.15] },
  { name: "puzzle-hill-top", pos: [3.7, 2.75, -3.15] },
  { name: "wishing-well", pos: [-1.65, 1.45, 2.65] },
  { name: "fox-home", pos: [-0.45, 1.85, 1.25] },
  { name: "west-shore", pos: [-6.65, 0.0, 0.0] },
  { name: "east-shore", pos: [6.85, 0.0, 0.0] },
  { name: "north-shore", pos: [0.0, 0.0, -6.05] },
  { name: "south-shore", pos: [0.0, 0.0, 5.75] },
];

// Visual focal center balancing west shore/cottage with east dock/sailboat
const VISUAL_TARGET: Vec3Tuple = [0.24, 0.95, -0.15];

const MIN_POLAR_ANGLE = Math.PI * 0.19;
const MAX_POLAR_ANGLE = Math.PI * 0.43;

export function computeIslandCameraFraming(
  width: number,
  height: number
): CameraFramingResult {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const aspect = safeW / safeH;

  let fov = 39;
  let azimuth = 0.1; // subtle warm diagonal showing cottage, garden, dock & fox clearly
  let polar = 0.98; // ~34° elevation above horizon
  let maxNdcX = 0.88;
  let maxNdcY = 0.8;

  let target: Vec3Tuple = VISUAL_TARGET;

  if (aspect < 0.72) {
    // Mobile portrait: slightly wider FOV + slightly elevated diorama angle so the
    // full island fills portrait width comfortably while foreground trees stay low
    // and all five locations remain visible and tappable.
    fov = 54;
    azimuth = 0.07;
    polar = 0.82;
    maxNdcX = 0.93;
    maxNdcY = 0.8;
    target = [0.22, 0.85, -0.08];
  } else if (aspect < 1.1) {
    // Tablet portrait / near-square
    fov = 44;
    azimuth = 0.09;
    polar = 0.92;
    maxNdcX = 0.89;
    maxNdcY = 0.78;
  } else if (aspect > 1.95) {
    // Wide mobile landscape: gentle vertical breathing room for toolbar & safe areas
    fov = 40;
    azimuth = 0.11;
    polar = 0.96;
    maxNdcX = 0.86;
    maxNdcY = 0.76;
  }

  // Unit vector from target toward camera
  const dirX = Math.sin(polar) * Math.sin(azimuth);
  const dirY = Math.cos(polar);
  const dirZ = Math.sin(polar) * Math.cos(azimuth);

  // Camera right = normalize(cross(worldUp=(0,1,0), dir))
  const rLen = Math.hypot(dirZ, dirX) || 1;
  const rX = dirZ / rLen;
  const rZ = -dirX / rLen;

  // Camera up = cross(dir, right) where right = (rX, 0, rZ)
  const uX = dirY * rZ;
  const uY = dirZ * rX - dirX * rZ;
  const uZ = -dirY * rX;
  const uLen = Math.hypot(uX, uY, uZ) || 1;
  const upX = uX / uLen;
  const upY = uY / uLen;
  const upZ = uZ / uLen;

  const tanHalfV = Math.tan(((fov * Math.PI) / 180) / 2);
  const tanHalfH = tanHalfV * aspect;

  let requiredDist = 11.0;

  for (const { pos } of ISLAND_FIT_POINTS) {
    const px = pos[0] - target[0];
    const py = pos[1] - target[1];
    const pz = pos[2] - target[2];

    const camRight = Math.abs(px * rX + pz * rZ);
    const camUp = Math.abs(px * upX + py * upY + pz * upZ);
    const camDepth = px * dirX + py * dirY + pz * dirZ;

    const dH = camDepth + camRight / (tanHalfH * maxNdcX);
    const dV = camDepth + camUp / (tanHalfV * maxNdcY);
    requiredDist = Math.max(requiredDist, dH, dV);
  }

  const distance = Math.max(11.5, Math.min(36, requiredDist));

  const position: Vec3Tuple = [
    target[0] + dirX * distance,
    target[1] + dirY * distance,
    target[2] + dirZ * distance,
  ];

  // Keep OrbitControls distance limits consistent with the adaptive camera
  const minDistance = Math.max(7.2, Math.min(12.0, distance * 0.45));
  const maxDistance = Math.max(19.0, distance * 1.38);

  return {
    fov,
    target: [...target] as Vec3Tuple,
    position,
    distance,
    minDistance,
    maxDistance,
    minPolarAngle: MIN_POLAR_ANGLE,
    maxPolarAngle: MAX_POLAR_ANGLE,
  };
}
