"use client";

import { useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import type { Group, Mesh } from "three";
import {
  WORLD_LOCATION_POSITIONS_3D,
  WORLD_OBJECT_POSITIONS_3D,
} from "@/data/worldLayout3d";
import type {
  DiscoveryObjectId,
  LocationId,
  WorldLocation,
  WorldObject,
} from "@/domain/types";
import { DiscoveryCottage3D } from "./DiscoveryCottage3D";
import { StoryTreehouse3D } from "./StoryTreehouse3D";
import { ModularLandmark3D } from "./ModularLandmark3D";
import { StorybookSailboat3D } from "./StorybookSailboat3D";
import { OrganicGardenGround3D } from "./OrganicGardenGround3D";
import { COLOR_GARDEN_PIECES } from "@/data/colorGarden3d";
import {
  LAGOON_DOCK_DECK_Y,
  LAGOON_DOCK_PIECES,
  LAGOON_DOCK_PILINGS,
  LAGOON_DOCK_ROTATION_Y,
} from "@/data/lagoonDock3d";
import { PUZZLE_HILL_PIECES } from "@/data/puzzleHill3d";

// Clean 1-line rollback switches to revert any landmark or boat to its primitive version if needed.
const USE_STORYBOOK_COTTAGE = true;
const USE_STORYBOOK_TREEHOUSE = true;
const USE_STORYBOOK_GARDEN = true;
const USE_STORYBOOK_DOCK = true;
const USE_STORYBOOK_PUZZLE_HILL = true;
const USE_STORYBOOK_SAILBOAT = true;

// Preload all modular landmark assets once so nothing waterfalls on first visit.
for (const url of new Set([
  ...COLOR_GARDEN_PIECES.map((p) => p.url),
  ...LAGOON_DOCK_PIECES.map((p) => p.url),
  ...PUZZLE_HILL_PIECES.map((p) => p.url),
])) {
  useGLTF.preload(url);
}

type IslandLandmarksProps = {
  locations: WorldLocation[];
  objects: WorldObject[];
  selectedLocationId: LocationId | null;
  discoveredObjectIds: DiscoveryObjectId[];
  reducedMotion: boolean;
  onSelectLocation: (location: WorldLocation) => void;
  onInteractObject: (object: WorldObject) => void;
};

function SelectionRing({
  active,
  accent,
  radius = 1.45,
  reducedMotion,
}: {
  active: boolean;
  accent: WorldLocation["accent"];
  radius?: number;
  reducedMotion: boolean;
}) {
  const ringRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!active || reducedMotion || !ringRef.current) return;
    const s = 1 + Math.sin(state.clock.elapsedTime * 3.0) * 0.04;
    ringRef.current.scale.set(s, s, 1);
  });

  if (!active) return null;
  const color =
    accent === "orange"
      ? "#fb4616"
      : accent === "marigold"
        ? "#f5a623"
        : accent === "sky"
          ? "#1e8fa8"
          : "#8c8073";

  return (
    <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.07, 0]}>
      <ringGeometry args={[radius, radius + 0.24, 28]} />
      <meshBasicMaterial color={color} transparent opacity={0.92} />
    </mesh>
  );
}

/**
 * Rich, recognizable low-poly 3D Starter Island landmarks and discovery objects.
 * Uses semantic IDs from src/data/worldLocations.ts & worldObjects.ts.
 */
export function IslandLandmarks({
  locations,
  objects,
  selectedLocationId,
  discoveredObjectIds,
  reducedMotion,
  onSelectLocation,
  onInteractObject,
}: IslandLandmarksProps) {
  const boatRef = useRef<Group>(null);
  const butterflyRef = useRef<Group>(null);
  const birdRef = useRef<Group>(null);
  const lanternRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (boatRef.current) {
      boatRef.current.position.y = Math.sin(t * 1.3) * 0.032;
      boatRef.current.rotation.z = Math.sin(t * 0.95) * 0.035;
    }
    if (butterflyRef.current) {
      butterflyRef.current.rotation.y = t * 0.85;
      butterflyRef.current.position.y = Math.sin(t * 2.6) * 0.1;
    }
    if (birdRef.current) {
      birdRef.current.position.y = Math.sin(t * 2.2) * 0.05;
    }
    if (lanternRef.current) {
      lanternRef.current.rotation.z = Math.sin(t * 1.6) * 0.08;
    }
  });

  const locMap = Object.fromEntries(locations.map((l) => [l.id, l])) as Record<
    LocationId,
    WorldLocation
  >;
  const objMap = Object.fromEntries(objects.map((o) => [o.id, o])) as Record<
    DiscoveryObjectId,
    WorldObject
  >;

  const handleLocClick = (id: LocationId) => (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const loc = locMap[id];
    if (loc) onSelectLocation(loc);
  };

  const handleObjClick =
    (id: DiscoveryObjectId) => (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      const obj = objMap[id];
      if (obj) onInteractObject(obj);
    };

  const pointerOver = () => {
    document.body.style.cursor = "pointer";
  };
  const pointerOut = () => {
    document.body.style.cursor = "auto";
  };

  return (
    <group>
      {/* 1. Discovery Cottage — warm storybook home with pitched roof overhang & fence */}
      <group
        position={WORLD_LOCATION_POSITIONS_3D["discovery-cottage"]}
        onClick={handleLocClick("discovery-cottage")}
        onPointerOver={pointerOver}
        onPointerOut={pointerOut}
      >
        <SelectionRing
          active={selectedLocationId === "discovery-cottage"}
          accent="orange"
          radius={1.48}
          reducedMotion={reducedMotion}
        />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <circleGeometry args={[1.45, 20]} />
          <meshBasicMaterial color="#4e7d46" transparent opacity={0.28} />
        </mesh>
        {(() => {
          const primitiveCottage = (
            <>
              {/* Stone foundation base */}
              <mesh position={[0, 0.14, 0]}>
                <boxGeometry args={[1.76, 0.28, 1.52]} />
                <meshStandardMaterial color="#c9c2b2" flatShading roughness={0.92} />
              </mesh>
              {/* Cream walls */}
              <mesh position={[0, 0.78, 0]}>
                <boxGeometry args={[1.6, 1.16, 1.38]} />
                <meshStandardMaterial color="#fff3dc" flatShading roughness={0.85} />
              </mesh>
              {/* Overhanging warm orange pitched roof (#FB4616) */}
              <mesh position={[0, 1.66, 0]} rotation={[0, Math.PI / 4, 0]}>
                <coneGeometry args={[1.48, 0.96, 4]} />
                <meshStandardMaterial color="#fb4616" flatShading roughness={0.76} />
              </mesh>
              {/* Brick chimney with cream cap */}
              <mesh position={[0.48, 1.88, -0.28]}>
                <boxGeometry args={[0.28, 0.62, 0.28]} />
                <meshStandardMaterial color="#c97349" flatShading roughness={0.9} />
              </mesh>
              <mesh position={[0.48, 2.22, -0.28]}>
                <boxGeometry args={[0.36, 0.08, 0.36]} />
                <meshStandardMaterial color="#f5e6cb" flatShading />
              </mesh>
              {/* Cozy porch step & framed door */}
              <mesh position={[0, 0.1, 0.85]}>
                <boxGeometry args={[0.7, 0.14, 0.34]} />
                <meshStandardMaterial color="#e0cfa9" flatShading />
              </mesh>
              <mesh position={[0, 0.56, 0.7]}>
                <boxGeometry args={[0.46, 0.74, 0.08]} />
                <meshStandardMaterial color="#8f532c" flatShading roughness={0.9} />
              </mesh>
              <mesh position={[0.14, 0.56, 0.76]}>
                <sphereGeometry args={[0.04, 8, 8]} />
                <meshStandardMaterial color="#f5b82e" />
              </mesh>
              {/* Framed sunlit windows */}
              {[-0.48, 0.48].map((wx) => (
                <group key={wx} position={[wx, 0.88, 0.7]}>
                  <mesh>
                    <boxGeometry args={[0.32, 0.34, 0.07]} />
                    <meshStandardMaterial color="#8f532c" flatShading />
                  </mesh>
                  <mesh position={[0, 0, 0.02]}>
                    <boxGeometry args={[0.22, 0.24, 0.05]} />
                    <meshStandardMaterial color="#ffe18c" roughness={0.35} />
                  </mesh>
                </group>
              ))}
              {/* Cute low white wooden fence beside garden */}
              {[-0.95, -0.55].map((fx) => (
                <mesh key={fx} position={[fx, 0.24, 1.05]}>
                  <boxGeometry args={[0.09, 0.44, 0.09]} />
                  <meshStandardMaterial color="#fff8ec" flatShading />
                </mesh>
              ))}
              <mesh position={[-0.75, 0.32, 1.05]}>
                <boxGeometry args={[0.52, 0.08, 0.06]} />
                <meshStandardMaterial color="#fff8ec" flatShading />
              </mesh>
            </>
          );
          return USE_STORYBOOK_COTTAGE ? (
            <DiscoveryCottage3D fallback={primitiveCottage} />
          ) : (
            primitiveCottage
          );
        })()}
      </group>

      {/* 2. Story Treehouse — multi-layered canopy, cozy cabin, balcony & glowing lantern */}
      <group
        position={WORLD_LOCATION_POSITIONS_3D["story-treehouse"]}
        onClick={handleLocClick("story-treehouse")}
        onPointerOver={pointerOver}
        onPointerOut={pointerOut}
      >
        <SelectionRing
          active={selectedLocationId === "story-treehouse"}
          accent="sky"
          radius={1.55}
          reducedMotion={reducedMotion}
        />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <circleGeometry args={[1.55, 20]} />
          <meshBasicMaterial color="#426f3c" transparent opacity={0.28} />
        </mesh>
        {(() => {
          const primitiveTreehouse = (
            <>
              {/* Flared trunk */}
              <mesh position={[0, 1.15, 0]}>
                <cylinderGeometry args={[0.42, 0.72, 2.35, 8]} />
                <meshStandardMaterial color="#7d4f2f" flatShading roughness={0.94} />
              </mesh>
              {/* Multi-layered canopy */}
              <mesh position={[0, 2.9, 0]}>
                <dodecahedronGeometry args={[1.5, 1]} />
                <meshStandardMaterial color="#4c9c56" flatShading roughness={0.86} />
              </mesh>
              <mesh position={[-0.95, 2.55, 0.3]}>
                <dodecahedronGeometry args={[0.88, 0]} />
                <meshStandardMaterial color="#67b86b" flatShading roughness={0.88} />
              </mesh>
              <mesh position={[0.92, 2.65, -0.25]}>
                <dodecahedronGeometry args={[0.92, 0]} />
                <meshStandardMaterial color="#3e8c48" flatShading roughness={0.88} />
              </mesh>
              {/* Wooden deck balcony */}
              <mesh position={[0.1, 1.38, 0.56]}>
                <boxGeometry args={[1.58, 0.14, 1.15]} />
                <meshStandardMaterial color="#b37542" flatShading roughness={0.9} />
              </mesh>
              {/* Cozy cabin */}
              <mesh position={[0.1, 1.88, 0.52]}>
                <boxGeometry args={[1.18, 0.88, 0.92]} />
                <meshStandardMaterial color="#d49860" flatShading roughness={0.88} />
              </mesh>
              <mesh position={[0.1, 2.48, 0.52]} rotation={[0, Math.PI / 4, 0]}>
                <coneGeometry args={[0.98, 0.56, 4]} />
                <meshStandardMaterial color="#1e8fa8" flatShading roughness={0.78} />
              </mesh>
              {/* Cozy arched doorway */}
              <mesh position={[0.1, 1.72, 1.0]}>
                <boxGeometry args={[0.38, 0.54, 0.06]} />
                <meshStandardMaterial color="#fff3d6" roughness={0.5} />
              </mesh>
              {/* Wooden rope ladder leading down */}
              <group position={[0.45, 0.72, 1.1]} rotation={[0.18, 0, 0]}>
                <mesh position={[-0.18, 0, 0]}>
                  <cylinderGeometry args={[0.035, 0.035, 1.4, 5]} />
                  <meshStandardMaterial color="#7d4f2f" />
                </mesh>
                <mesh position={[0.18, 0, 0]}>
                  <cylinderGeometry args={[0.035, 0.035, 1.4, 5]} />
                  <meshStandardMaterial color="#7d4f2f" />
                </mesh>
                {[-0.45, -0.15, 0.15, 0.45].map((ry) => (
                  <mesh key={ry} position={[0, ry, 0]}>
                    <boxGeometry args={[0.4, 0.05, 0.05]} />
                    <meshStandardMaterial color="#b37542" />
                  </mesh>
                ))}
              </group>
              {/* Gently swaying warm marigold lantern */}
              <mesh ref={lanternRef} position={[-0.68, 1.8, 0.96]}>
                <sphereGeometry args={[0.17, 10, 10]} />
                <meshStandardMaterial
                  color="#ffd166"
                  emissive="#f5a623"
                  emissiveIntensity={0.42}
                />
              </mesh>
            </>
          );
          return USE_STORYBOOK_TREEHOUSE ? (
            <StoryTreehouse3D
              fallback={primitiveTreehouse}
              lanternRef={lanternRef}
            />
          ) : (
            primitiveTreehouse
          );
        })()}
      </group>

      {/* 3. Color Garden — storybook botanical beds, stone border, fence, cart & shape sculptures */}
      <group
        position={WORLD_LOCATION_POSITIONS_3D["color-garden"]}
        onClick={handleLocClick("color-garden")}
        onPointerOver={pointerOver}
        onPointerOut={pointerOut}
      >
        <SelectionRing
          active={selectedLocationId === "color-garden"}
          accent="marigold"
          radius={1.45}
          reducedMotion={reducedMotion}
        />
        {(() => {
          const shapeCenter = (
            <>
              {/* Soft organic kidney-shaped meadow/soil clearing (zero rigid circles or square curbs) */}
              <OrganicGardenGround3D />
              {/* Marigold garden archway framing the central activity shapes */}
              <mesh position={[0, 0.7, -0.46]}>
                <torusGeometry args={[0.72, 0.095, 8, 22, Math.PI]} />
                <meshStandardMaterial color="#f5a623" roughness={0.72} />
              </mesh>
              {[-0.72, 0.72].map((px) => (
                <mesh key={px} position={[px, 0.24, -0.46]}>
                  <cylinderGeometry args={[0.14, 0.18, 0.44, 10]} />
                  <meshStandardMaterial color="#d9c6a2" roughness={0.92} />
                </mesh>
              ))}
              {/* 4 recognizable colorful shape sculptures on organic curved spacing (colors-shapes activity) */}
              <mesh position={[-0.48, 0.3, 0.16]}>
                <sphereGeometry args={[0.23, 16, 14]} />
                <meshStandardMaterial color="#fb4616" roughness={0.48} />
              </mesh>
              <mesh position={[0.06, 0.34, -0.08]}>
                <octahedronGeometry args={[0.25, 0]} />
                <meshStandardMaterial color="#f5b82e" flatShading roughness={0.46} />
              </mesh>
              <mesh position={[0.52, 0.3, 0.18]}>
                <coneGeometry args={[0.22, 0.52, 4]} />
                <meshStandardMaterial color="#1e8fa8" flatShading roughness={0.52} />
              </mesh>
              {/* Softly rotated friendly green square block (never dead-square grid aligned) */}
              <mesh position={[-0.08, 0.2, 0.48]} rotation={[0, 0.32, 0]}>
                <boxGeometry args={[0.32, 0.32, 0.32]} />
                <meshStandardMaterial color="#4b9e56" roughness={0.6} />
              </mesh>
              {/* Small terracotta planters tucked asymmetrically along the organic edge */}
              {[
                [-0.82, 0.13, 0.78],
                [0.84, 0.13, 0.64],
              ].map((pos, idx) => (
                <group key={idx} position={pos as [number, number, number]}>
                  <mesh>
                    <cylinderGeometry args={[0.135, 0.105, 0.22, 9]} />
                    <meshStandardMaterial color="#c97349" roughness={0.86} />
                  </mesh>
                  <mesh position={[0, 0.12, 0]}>
                    <cylinderGeometry args={[0.145, 0.135, 0.045, 9]} />
                    <meshStandardMaterial color="#d88257" roughness={0.82} />
                  </mesh>
                  <mesh position={[0, 0.16, 0]}>
                    <sphereGeometry args={[0.1, 8, 6]} />
                    <meshStandardMaterial color="#5ca842" roughness={0.9} />
                  </mesh>
                  <mesh position={[0.035, 0.24, 0.02]}>
                    <sphereGeometry args={[0.04, 7, 6]} />
                    <meshStandardMaterial
                      color={idx === 0 ? "#f5a623" : "#fb4616"}
                      roughness={0.72}
                    />
                  </mesh>
                </group>
              ))}
              {/* Tiny teal storybook watering can resting beside the left bed */}
              <group position={[-0.68, 0.12, 0.46]} rotation={[0, 0.72, 0]}>
                <mesh>
                  <cylinderGeometry args={[0.07, 0.085, 0.17, 10]} />
                  <meshStandardMaterial color="#1e8fa8" roughness={0.48} />
                </mesh>
                <mesh position={[0.095, 0.03, 0]} rotation={[0, 0, -0.78]}>
                  <cylinderGeometry args={[0.016, 0.026, 0.17, 6]} />
                  <meshStandardMaterial color="#1e8fa8" roughness={0.48} />
                </mesh>
                <mesh position={[-0.075, 0.02, 0]} rotation={[0, 0, 0.4]}>
                  <torusGeometry args={[0.052, 0.012, 6, 10]} />
                  <meshStandardMaterial color="#d9b25f" roughness={0.45} />
                </mesh>
              </group>
            </>
          );
          const primitiveGarden = (
            <>
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
                <circleGeometry args={[1.38, 20]} />
                <meshStandardMaterial color="#f6e7c9" roughness={0.92} />
              </mesh>
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
                <ringGeometry args={[1.28, 1.42, 20]} />
                <meshStandardMaterial color="#d8c8a8" roughness={0.94} />
              </mesh>
              <mesh position={[0, 0.72, -0.58]}>
                <torusGeometry args={[0.78, 0.11, 8, 18, Math.PI]} />
                <meshStandardMaterial color="#f5a623" flatShading roughness={0.75} />
              </mesh>
              {[-0.78, 0.78].map((px) => (
                <mesh key={px} position={[px, 0.25, -0.58]}>
                  <cylinderGeometry args={[0.2, 0.24, 0.45, 7]} />
                  <meshStandardMaterial color="#e0cfa9" flatShading />
                </mesh>
              ))}
              <mesh position={[-0.56, 0.36, 0.24]}>
                <sphereGeometry args={[0.29, 14, 12]} />
                <meshStandardMaterial color="#fb4616" roughness={0.5} />
              </mesh>
              <mesh position={[0.04, 0.4, -0.06]}>
                <octahedronGeometry args={[0.31, 0]} />
                <meshStandardMaterial color="#f5b82e" flatShading roughness={0.48} />
              </mesh>
              <mesh position={[0.62, 0.38, 0.2]}>
                <coneGeometry args={[0.28, 0.64, 4]} />
                <meshStandardMaterial color="#1e8fa8" flatShading roughness={0.55} />
              </mesh>
              <mesh position={[-0.08, 0.25, 0.6]}>
                <boxGeometry args={[0.42, 0.42, 0.42]} />
                <meshStandardMaterial color="#3f8f4e" flatShading roughness={0.6} />
              </mesh>
            </>
          );
          return USE_STORYBOOK_GARDEN ? (
            <ModularLandmark3D
              pieces={COLOR_GARDEN_PIECES}
              fallback={primitiveGarden}
            >
              {shapeCenter}
            </ModularLandmark3D>
          ) : (
            primitiveGarden
          );
        })()}
      </group>

      {/* 4. Lagoon Dock — complete shoreline-to-lagoon pier along local +X */}
      <group
        position={WORLD_LOCATION_POSITIONS_3D["lagoon-dock"]}
        onClick={handleLocClick("lagoon-dock")}
        onPointerOver={pointerOver}
        onPointerOut={pointerOut}
      >
        <SelectionRing
          active={selectedLocationId === "lagoon-dock"}
          accent="sky"
          radius={1.45}
          reducedMotion={reducedMotion}
        />
        <group rotation={[0, LAGOON_DOCK_ROTATION_Y, 0]}>
          {(() => {
            const deckY = LAGOON_DOCK_DECK_Y;
            const dockSupportAndNautical = (
              <>
                {/* Solid shore-entry step risers so the stepped entrance never floats */}
                <mesh position={[-1.42, 0.48, 0]}>
                  <boxGeometry args={[0.44, 0.16, 1.02]} />
                  <meshStandardMaterial color="#8f5830" roughness={0.92} />
                </mesh>
                <mesh position={[-1.06, 0.34, 0]}>
                  <boxGeometry args={[0.4, 0.16, 1.02]} />
                  <meshStandardMaterial color="#7d4a26" roughness={0.92} />
                </mesh>

                {/* Crisp transverse oak deck planks along main pier + widened outer T-landing */}
                {[
                  -0.78, -0.58, -0.38, -0.18, 0.02, 0.22, 0.42, 0.62,
                ].map((px, idx) => (
                  <mesh key={px} position={[px, deckY + 0.012, 0]}>
                    <boxGeometry args={[0.165, 0.04, 1.0]} />
                    <meshStandardMaterial
                      color={idx % 2 === 0 ? "#c88a55" : "#ba7d49"}
                      roughness={0.88}
                    />
                  </mesh>
                ))}
                {[0.82, 1.02, 1.22].map((px, idx) => (
                  <mesh key={px} position={[px, deckY + 0.012, 0]}>
                    <boxGeometry args={[0.17, 0.045, 1.38]} />
                    <meshStandardMaterial
                      color={idx % 2 === 0 ? "#c88a55" : "#b87a46"}
                      roughness={0.88}
                    />
                  </mesh>
                ))}

                {/* Continuous thick side stringers / fascia beams under the main pier */}
                {[-0.45, 0.45].map((sz) => (
                  <mesh key={sz} position={[-0.08, deckY - 0.075, sz]}>
                    <boxGeometry args={[1.68, 0.12, 0.095]} />
                    <meshStandardMaterial color="#754624" roughness={0.92} />
                  </mesh>
                ))}
                {/* Widened outer T-landing fascia beams */}
                {[-0.64, 0.64].map((sz) => (
                  <mesh key={sz} position={[1.03, deckY - 0.075, sz]}>
                    <boxGeometry args={[0.66, 0.12, 0.095]} />
                    <meshStandardMaterial color="#754624" roughness={0.92} />
                  </mesh>
                ))}
                {/* Outer end rim beam */}
                <mesh position={[1.32, deckY - 0.075, 0]}>
                  <boxGeometry args={[0.09, 0.12, 1.38]} />
                  <meshStandardMaterial color="#754624" roughness={0.92} />
                </mesh>

                {/* Cross-cap beams uniting each piling pair beneath the stringers */}
                {[-0.82, -0.1, 0.62].map((cx) => (
                  <mesh key={cx} position={[cx, deckY - 0.15, 0]}>
                    <boxGeometry args={[0.11, 0.09, 1.06]} />
                    <meshStandardMaterial color="#663c1e" roughness={0.94} />
                  </mesh>
                ))}
                <mesh position={[1.28, deckY - 0.15, 0]}>
                  <boxGeometry args={[0.11, 0.09, 1.38]} />
                  <meshStandardMaterial color="#663c1e" roughness={0.94} />
                </mesh>

                {/* Eight sturdy round timber pilings grounded deep into the actual seabed */}
                {LAGOON_DOCK_PILINGS.map((p, idx) => {
                  const h = p.topY - p.bottomY;
                  const cy = (p.topY + p.bottomY) / 2;
                  return (
                    <group key={idx}>
                      <mesh position={[p.x, cy, p.z]}>
                        <cylinderGeometry args={[0.075, 0.085, h, 8]} />
                        <meshStandardMaterial color="#6e4122" roughness={0.94} />
                      </mesh>
                      <mesh position={[p.x, p.topY + 0.02, p.z]}>
                        <cylinderGeometry args={[0.084, 0.084, 0.04, 8]} />
                        <meshStandardMaterial color="#8f5b34" roughness={0.88} />
                      </mesh>
                    </group>
                  );
                })}

                {/* Outer corner mooring bollard + coiled rope facing the sailboat */}
                <mesh position={[1.22, deckY + 0.12, 0.36]}>
                  <cylinderGeometry args={[0.07, 0.082, 0.24, 8]} />
                  <meshStandardMaterial color="#6b3f20" roughness={0.94} />
                </mesh>
                <mesh position={[1.22, deckY + 0.09, 0.36]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.088, 0.024, 6, 12]} />
                  <meshStandardMaterial color="#dfc296" roughness={0.95} />
                </mesh>

                {/* Small wooden nautical barrel tucked beside the landing corner */}
                <group position={[0.84, deckY + 0.18, 0.48]}>
                  <mesh>
                    <cylinderGeometry args={[0.135, 0.125, 0.32, 10]} />
                    <meshStandardMaterial color="#9e6234" roughness={0.88} />
                  </mesh>
                  <mesh position={[0, 0.09, 0]}>
                    <cylinderGeometry args={[0.143, 0.143, 0.032, 10]} />
                    <meshStandardMaterial color="#4e463e" roughness={0.78} />
                  </mesh>
                  <mesh position={[0, -0.09, 0]}>
                    <cylinderGeometry args={[0.138, 0.138, 0.032, 10]} />
                    <meshStandardMaterial color="#4e463e" roughness={0.78} />
                  </mesh>
                </group>

                {/* Warm dock lantern post at the outer south corner guiding little sailors */}
                <mesh position={[1.24, deckY + 0.62, 0.6]}>
                  <cylinderGeometry args={[0.052, 0.064, 0.88, 8]} />
                  <meshStandardMaterial color="#6b3f20" roughness={0.92} />
                </mesh>
                <mesh position={[1.24, deckY + 1.09, 0.6]}>
                  <sphereGeometry args={[0.125, 10, 10]} />
                  <meshStandardMaterial
                    color="#ffe082"
                    emissive="#f5a623"
                    emissiveIntensity={0.44}
                  />
                </mesh>
                <mesh position={[1.24, deckY + 1.22, 0.6]}>
                  <coneGeometry args={[0.15, 0.1, 6]} />
                  <meshStandardMaterial color="#59351c" roughness={0.9} />
                </mesh>
              </>
            );
            const primitiveDock = (
              <>
                {[-1.0, -0.66, -0.32, 0.02, 0.36, 0.7, 1.04].map((pz) => (
                  <mesh key={pz} position={[0, 0.22, pz]}>
                    <boxGeometry args={[1.18, 0.1, 0.28]} />
                    <meshStandardMaterial color="#c4834e" flatShading roughness={0.9} />
                  </mesh>
                ))}
                {[-0.48, 0.48].map((sx) => (
                  <mesh key={sx} position={[sx, 0.16, 0.02]}>
                    <boxGeometry args={[0.1, 0.12, 2.4]} />
                    <meshStandardMaterial color="#8c542c" flatShading />
                  </mesh>
                ))}
                {[
                  [-0.48, -0.05, -0.82],
                  [0.48, -0.05, -0.82],
                  [-0.48, -0.05, 0.05],
                  [0.48, -0.05, 0.05],
                  [-0.48, -0.05, 0.92],
                  [0.48, -0.05, 0.92],
                ].map((pos, idx) => (
                  <mesh key={idx} position={pos as [number, number, number]}>
                    <cylinderGeometry args={[0.09, 0.1, 0.85, 6]} />
                    <meshStandardMaterial color="#7e4b26" flatShading roughness={0.92} />
                  </mesh>
                ))}
                <mesh position={[-0.48, 0.86, 0.92]}>
                  <cylinderGeometry args={[0.06, 0.07, 0.95, 6]} />
                  <meshStandardMaterial color="#7e4b26" flatShading />
                </mesh>
                <mesh position={[-0.48, 1.38, 0.92]}>
                  <sphereGeometry args={[0.14, 10, 10]} />
                  <meshStandardMaterial
                    color="#ffe082"
                    emissive="#f5a623"
                    emissiveIntensity={0.38}
                  />
                </mesh>
              </>
            );
            return USE_STORYBOOK_DOCK ? (
              <ModularLandmark3D
                pieces={LAGOON_DOCK_PIECES}
                fallback={primitiveDock}
              >
                {dockSupportAndNautical}
              </ModularLandmark3D>
            ) : (
              primitiveDock
            );
          })()}
        </group>
      </group>

      {/* 5. Puzzle Hill — sculpted hilltop stone-arch sanctuary (clearly marked Coming Soon) */}
      <group
        position={WORLD_LOCATION_POSITIONS_3D["puzzle-hill"]}
        onClick={handleLocClick("puzzle-hill")}
        onPointerOver={pointerOver}
        onPointerOut={pointerOut}
      >
        <SelectionRing
          active={selectedLocationId === "puzzle-hill"}
          accent="muted"
          radius={1.25}
          reducedMotion={reducedMotion}
        />
        {(() => {
          const hillAccents = (
            <>
              {/* Carved stone sanctuary pedestal grounding the mystery gem */}
              <mesh position={[0.0, 0.11, -0.18]}>
                <cylinderGeometry args={[0.34, 0.4, 0.22, 10]} />
                <meshStandardMaterial color="#bfb8a8" roughness={0.94} />
              </mesh>
              <mesh position={[0.0, 0.25, -0.18]}>
                <cylinderGeometry args={[0.24, 0.29, 0.08, 10]} />
                <meshStandardMaterial color="#d6cebd" roughness={0.9} />
              </mesh>
              {/* Gentle warm mystery gem inside the stone arch signaling "Coming Soon" */}
              <mesh position={[0.0, 0.84, -0.18]} rotation={[0.2, 0.5, 0.1]}>
                <octahedronGeometry args={[0.2, 0]} />
                <meshStandardMaterial
                  color="#ffd166"
                  emissive="#f5a623"
                  emissiveIntensity={0.35}
                  roughness={0.35}
                />
              </mesh>
              {/* Wooden directional signpost set clearly beside the stone approach */}
              <group position={[0.72, 0, 0.54]}>
                <mesh position={[0, 0.5, 0]}>
                  <cylinderGeometry args={[0.065, 0.085, 1.0, 7]} />
                  <meshStandardMaterial color="#8c5a34" roughness={0.92} />
                </mesh>
                <mesh position={[0.16, 0.78, 0.04]} rotation={[0, -0.28, 0]}>
                  <boxGeometry args={[0.72, 0.24, 0.08]} />
                  <meshStandardMaterial color="#d2a06c" roughness={0.9} />
                </mesh>
                <mesh position={[-0.12, 0.52, 0.03]} rotation={[0, 0.24, 0]}>
                  <boxGeometry args={[0.58, 0.2, 0.08]} />
                  <meshStandardMaterial color="#e8c89c" roughness={0.9} />
                </mesh>
              </group>
            </>
          );
          const primitiveHill = (
            <>
              <mesh position={[0, 0.65, 0]}>
                <cylinderGeometry args={[0.09, 0.12, 1.35, 6]} />
                <meshStandardMaterial color="#8c5a34" flatShading roughness={0.92} />
              </mesh>
              <mesh position={[0.24, 1.0, 0.06]} rotation={[0, -0.25, 0]}>
                <boxGeometry args={[0.96, 0.34, 0.1]} />
                <meshStandardMaterial color="#d2a06c" flatShading roughness={0.9} />
              </mesh>
              <mesh position={[-0.18, 0.66, 0.04]} rotation={[0, 0.22, 0]}>
                <boxGeometry args={[0.8, 0.28, 0.1]} />
                <meshStandardMaterial color="#e8c89c" flatShading roughness={0.9} />
              </mesh>
              <mesh position={[-0.65, 0.12, 0.35]}>
                <dodecahedronGeometry args={[0.22, 0]} />
                <meshStandardMaterial color="#b2b7ae" flatShading />
              </mesh>
              <mesh position={[-0.65, 0.32, 0.35]}>
                <dodecahedronGeometry args={[0.14, 0]} />
                <meshStandardMaterial color="#c9cec6" flatShading />
              </mesh>
            </>
          );
          return USE_STORYBOOK_PUZZLE_HILL ? (
            <ModularLandmark3D
              pieces={PUZZLE_HILL_PIECES}
              fallback={primitiveHill}
            >
              {hillAccents}
            </ModularLandmark3D>
          ) : (
            primitiveHill
          );
        })()}
      </group>

      {/* Discovery 1: Wishing Well */}
      <group
        position={WORLD_OBJECT_POSITIONS_3D["wishing-well"]}
        onClick={handleObjClick("wishing-well")}
        onPointerOver={pointerOver}
        onPointerOut={pointerOut}
      >
        <mesh position={[0, 0.26, 0]}>
          <cylinderGeometry args={[0.38, 0.42, 0.52, 8]} />
          <meshStandardMaterial
            color={
              discoveredObjectIds.includes("wishing-well")
                ? "#7eb88c"
                : "#a6aea8"
            }
            flatShading
            roughness={0.9}
          />
        </mesh>
        <mesh position={[0, 0.53, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.28, 10]} />
          <meshStandardMaterial color="#4cb1cc" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.98, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[0.52, 0.38, 4]} />
          <meshStandardMaterial color="#b97745" flatShading roughness={0.9} />
        </mesh>
      </group>

      {/* Discovery 2: Singing Bluebird */}
      <group
        position={WORLD_OBJECT_POSITIONS_3D.bluebird}
        onClick={handleObjClick("bluebird")}
        onPointerOver={pointerOver}
        onPointerOut={pointerOut}
      >
        <group ref={birdRef}>
          <mesh>
            <sphereGeometry args={[0.24, 10, 10]} />
            <meshStandardMaterial color="#38a6d6" flatShading roughness={0.62} />
          </mesh>
          <mesh position={[0.18, 0.04, 0.14]} rotation={[0, 0.6, -Math.PI / 2]}>
            <coneGeometry args={[0.08, 0.18, 5]} />
            <meshStandardMaterial color="#f5a623" flatShading />
          </mesh>
        </group>
      </group>

      {/* Discovery 3: Bobbing Sailboat (single animated parent group) */}
      <group
        position={WORLD_OBJECT_POSITIONS_3D.sailboat}
        onClick={handleObjClick("sailboat")}
        onPointerOver={pointerOver}
        onPointerOut={pointerOut}
      >
        <group ref={boatRef} rotation={[0, -0.78, 0]}>
          {USE_STORYBOOK_SAILBOAT ? (
            <StorybookSailboat3D />
          ) : (
            <>
              <mesh position={[0, 0.14, 0]}>
                <boxGeometry args={[0.68, 0.24, 1.2]} />
                <meshStandardMaterial color="#c4783e" flatShading roughness={0.85} />
              </mesh>
              <mesh position={[0, 0.72, 0]}>
                <cylinderGeometry args={[0.04, 0.05, 1.05, 6]} />
                <meshStandardMaterial color="#6e4120" flatShading />
              </mesh>
              <mesh position={[0.08, 0.76, -0.02]} rotation={[0, Math.PI / 2, 0]}>
                <coneGeometry args={[0.42, 0.85, 3]} />
                <meshStandardMaterial color="#fff8ec" flatShading roughness={0.75} />
              </mesh>
              <mesh position={[0.08, 1.24, 0.08]}>
                <boxGeometry args={[0.06, 0.14, 0.24]} />
                <meshStandardMaterial color="#fb4616" flatShading />
              </mesh>
            </>
          )}
        </group>
      </group>

      {/* Discovery 4: Fluttering Butterflies */}
      <group
        position={WORLD_OBJECT_POSITIONS_3D.butterflies}
        onClick={handleObjClick("butterflies")}
        onPointerOver={pointerOver}
        onPointerOut={pointerOut}
      >
        <group ref={butterflyRef}>
          <mesh position={[0.38, 0, 0]} rotation={[0.4, 0, 0]}>
            <boxGeometry args={[0.26, 0.04, 0.22]} />
            <meshStandardMaterial color="#f5a623" flatShading />
          </mesh>
          <mesh position={[-0.36, 0.14, 0.2]} rotation={[-0.3, 0.8, 0]}>
            <boxGeometry args={[0.24, 0.04, 0.2]} />
            <meshStandardMaterial color="#1e8fa8" flatShading />
          </mesh>
        </group>
      </group>
    </group>
  );
}
