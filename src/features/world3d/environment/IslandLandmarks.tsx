"use client";

import { useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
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
      boatRef.current.position.y = Math.sin(t * 1.4) * 0.055;
      boatRef.current.rotation.z = Math.sin(t * 1.05) * 0.055;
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
      </group>

      {/* 3. Color Garden — stone patio, marigold archway, colorful bunting & shape sculptures */}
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
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
          <circleGeometry args={[1.38, 20]} />
          <meshStandardMaterial color="#f6e7c9" roughness={0.92} />
        </mesh>
        {/* Raised stone rim */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
          <ringGeometry args={[1.28, 1.42, 20]} />
          <meshStandardMaterial color="#d8c8a8" roughness={0.94} />
        </mesh>
        {/* Marigold garden archway */}
        <mesh position={[0, 0.72, -0.58]}>
          <torusGeometry args={[0.78, 0.11, 8, 18, Math.PI]} />
          <meshStandardMaterial color="#f5a623" flatShading roughness={0.75} />
        </mesh>
        {/* Base planters supporting the arch */}
        {[-0.78, 0.78].map((px) => (
          <mesh key={px} position={[px, 0.25, -0.58]}>
            <cylinderGeometry args={[0.2, 0.24, 0.45, 7]} />
            <meshStandardMaterial color="#e0cfa9" flatShading />
          </mesh>
        ))}
        {/* 4 bright low-poly shape sculptures */}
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
      </group>

      {/* 4. Lagoon Dock — planked pier extending over calm turquoise cove + lantern post */}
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
        <group rotation={[0, -0.55, 0]}>
          {/* Individual wood planks */}
          {[-1.0, -0.66, -0.32, 0.02, 0.36, 0.7, 1.04].map((pz) => (
            <mesh key={pz} position={[0, 0.22, pz]}>
              <boxGeometry args={[1.18, 0.1, 0.28]} />
              <meshStandardMaterial color="#c4834e" flatShading roughness={0.9} />
            </mesh>
          ))}
          {/* Side stringers */}
          {[-0.48, 0.48].map((sx) => (
            <mesh key={sx} position={[sx, 0.16, 0.02]}>
              <boxGeometry args={[0.1, 0.12, 2.4]} />
              <meshStandardMaterial color="#8c542c" flatShading />
            </mesh>
          ))}
          {/* Support posts */}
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
          {/* Warm dock lantern post */}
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
        </group>
      </group>

      {/* 5. Puzzle Hill — elevated future landmark with wooden signpost & stone cairn */}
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
        {/* Friendly small stacked stone cairn */}
        <mesh position={[-0.65, 0.12, 0.35]}>
          <dodecahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#b2b7ae" flatShading />
        </mesh>
        <mesh position={[-0.65, 0.32, 0.35]}>
          <dodecahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial color="#c9cec6" flatShading />
        </mesh>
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

      {/* Discovery 3: Bobbing Sailboat */}
      <group
        position={WORLD_OBJECT_POSITIONS_3D.sailboat}
        onClick={handleObjClick("sailboat")}
        onPointerOver={pointerOver}
        onPointerOut={pointerOut}
      >
        <group ref={boatRef} rotation={[0, -0.45, 0]}>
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
