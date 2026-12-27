"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  type Group,
  type Mesh,
} from "three";
import { getTerrainHeight, WATER_LEVEL } from "@/data/worldLayout3d";
import { PuzzleHillBridge3D } from "./PuzzleHillBridge3D";

// Rollback switch for legacy scattered stones and floating wooden footbridge.
const SHOW_LEGACY_PATH_STONES = false;
const USE_GROUNDED_PUZZLE_BRIDGE = true;

const PATH_STONES: [number, number][] = [
  [-2.1, 1.9],
  [-1.35, 1.55],
  [-0.55, 1.25],
  [0.15, 1.1],
  [-0.85, 0.35],
  [-1.25, -0.55],
  [-1.65, -1.45],
  [1.65, 1.45],
  [2.35, 1.8],
  [2.95, 2.05],
  [1.4, -0.55],
  [1.95, -1.3],
];

const CLOUDS: { pos: [number, number, number]; scale: number }[] = [
  { pos: [-8.8, 6.4, -7.2], scale: 1.15 },
  { pos: [7.8, 7.0, -7.8], scale: 1.3 },
  { pos: [-1.2, 7.6, -10.5], scale: 1.0 },
  { pos: [-11.5, 5.4, 1.5], scale: 0.85 },
  { pos: [11.2, 5.9, 2.2], scale: 0.9 },
];

const DISTANT_ISLETS: { pos: [number, number, number]; scale: number }[] = [
  { pos: [-12.5, -0.25, -8.5], scale: 1.25 },
  { pos: [12.0, -0.25, -9.2], scale: 1.45 },
  { pos: [11.8, -0.25, 6.2], scale: 0.95 },
  { pos: [-11.2, -0.25, 7.8], scale: 0.9 },
];

/**
 * Generates an organic low-poly sculpted island mesh with smooth vertex coloring
 * transitioning naturally from warm underwater sand -> cream beach -> sunlit meadow -> hills.
 */
function buildIslandGeometry(): BufferGeometry {
  const size = 20.6;
  const segments = 52;
  const geo = new BufferGeometry();
  const vertsPerSide = segments + 1;
  const positions = new Float32Array(vertsPerSide * vertsPerSide * 3);
  const colors = new Float32Array(vertsPerSide * vertsPerSide * 3);
  const indices: number[] = [];

  const colorSandDeep = new Color("#d9be8a");
  const colorBeach = new Color("#f5dba8");
  const colorGrassLow = new Color("#84c472");
  const colorGrassHigh = new Color("#65ab5d");
  const colorHillTop = new Color("#8fd07e");
  const tmpColor = new Color();

  for (let iz = 0; iz <= segments; iz++) {
    for (let ix = 0; ix <= segments; ix++) {
      const idx = iz * vertsPerSide + ix;
      const x = (ix / segments - 0.5) * size;
      const z = (iz / segments - 0.5) * size;
      const y = getTerrainHeight(x, z);

      positions[idx * 3] = x;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = z;

      if (y < -0.14) {
        tmpColor.copy(colorSandDeep);
      } else if (y < 0.1) {
        const k = Math.max(0, Math.min(1, (y + 0.14) / 0.24));
        tmpColor.copy(colorSandDeep).lerp(colorBeach, k);
      } else if (y < 0.26) {
        const k = Math.max(0, Math.min(1, (y - 0.1) / 0.16));
        tmpColor.copy(colorBeach).lerp(colorGrassLow, k);
      } else if (y < 0.92) {
        const k = Math.max(0, Math.min(1, (y - 0.26) / 0.66));
        tmpColor.copy(colorGrassLow).lerp(colorGrassHigh, k);
      } else {
        const k = Math.max(0, Math.min(1, (y - 0.92) / 0.6));
        tmpColor.copy(colorGrassHigh).lerp(colorHillTop, k);
      }

      colors[idx * 3] = tmpColor.r;
      colors[idx * 3 + 1] = tmpColor.g;
      colors[idx * 3 + 2] = tmpColor.b;
    }
  }

  for (let iz = 0; iz < segments; iz++) {
    for (let ix = 0; ix < segments; ix++) {
      const a = iz * vertsPerSide + ix;
      const b = a + 1;
      const c = a + vertsPerSide;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  geo.setAttribute("position", new BufferAttribute(positions, 3));
  geo.setAttribute("color", new BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Cohesive miniature sculpted Starter Island landscape:
 * - Organic heightfield terrain with smooth sand/beach/meadow/hill transitions
 * - Layered lagoon water with subtle animated ripple rings
 * - Curved wooden bridge connecting the meadow to elevated Puzzle Hill
 * - Winding stepping-stone path following terrain height
 * - Distant sea stacks & softly drifting clouds for foreground/background depth
 */
export function IslandTerrain({ reducedMotion }: { reducedMotion: boolean }) {
  const cloudGroupRef = useRef<Group>(null);
  const rippleRef = useRef<Mesh>(null);
  const islandGeo = useMemo(() => buildIslandGeometry(), []);

  useEffect(() => {
    return () => {
      islandGeo.dispose();
    };
  }, [islandGeo]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (rippleRef.current) {
      const s = 1 + Math.sin(t * 0.9) * 0.025;
      rippleRef.current.scale.set(s, s, 1);
    }
    if (cloudGroupRef.current) {
      cloudGroupRef.current.position.x = Math.sin(t * 0.07) * 0.9;
    }
  });

  return (
    <group>
      {/* Surrounding deep sky-teal sea */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, WATER_LEVEL - 0.08, 0]}>
        <circleGeometry args={[48, 36]} />
        <meshStandardMaterial color="#3da3c2" roughness={0.48} metalness={0.04} />
      </mesh>

      {/* Sunlit shallow turquoise lagoon surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, WATER_LEVEL, 0.2]}>
        <circleGeometry args={[11.4, 32]} />
        <meshStandardMaterial
          color="#5ec4d9"
          roughness={0.36}
          transparent
          opacity={0.78}
        />
      </mesh>

      {/* Subtle animated water shimmer ring around the island */}
      <mesh
        ref={rippleRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0.1, WATER_LEVEL + 0.015, 0.1]}
      >
        <ringGeometry args={[7.55, 8.3, 32]} />
        <meshBasicMaterial color="#e0f6fc" transparent opacity={0.48} />
      </mesh>

      {/* Sculpted organic island heightfield */}
      <mesh geometry={islandGeo}>
        <meshStandardMaterial
          vertexColors
          flatShading
          roughness={0.9}
          metalness={0.0}
        />
      </mesh>

      {/* Background distant sea stacks / miniature islets for rich horizon depth */}
      {DISTANT_ISLETS.map((islet, idx) => (
        <group key={idx} position={islet.pos} scale={islet.scale}>
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.9, 1.55, 1.1, 7]} />
            <meshStandardMaterial color="#d8c196" flatShading roughness={0.95} />
          </mesh>
          <mesh position={[0, 0.92, 0]}>
            <cylinderGeometry args={[0.68, 0.92, 0.32, 7]} />
            <meshStandardMaterial color="#73b56c" flatShading roughness={0.92} />
          </mesh>
          <mesh position={[0.15, 1.5, -0.05]}>
            <coneGeometry args={[0.48, 0.95, 6]} />
            <meshStandardMaterial color="#4e9b5c" flatShading roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* Legacy stepping stones (hidden when IslandPaths3D is active; retained for rollback) */}
      {SHOW_LEGACY_PATH_STONES
        ? PATH_STONES.map(([x, z], idx) => (
            <mesh
              key={idx}
              position={[x, getTerrainHeight(x, z) + 0.03, z]}
              rotation={[-Math.PI / 2, 0, idx * 0.55]}
            >
              <cylinderGeometry args={[0.38, 0.42, 0.05, 7]} />
              <meshStandardMaterial color="#f2cf9a" flatShading roughness={0.94} />
            </mesh>
          ))
        : null}

      {/* Grounded storybook stone-and-timber crossing up Puzzle Hill (old bridge retained as rollback) */}
      {USE_GROUNDED_PUZZLE_BRIDGE ? (
        <PuzzleHillBridge3D />
      ) : (
        <group
          position={[2.45, getTerrainHeight(2.45, -2.05) + 0.22, -2.05]}
          rotation={[0.3, -0.68, 0]}
        >
          <mesh>
            <boxGeometry args={[1.05, 0.12, 1.95]} />
            <meshStandardMaterial color="#bf814c" flatShading roughness={0.88} />
          </mesh>
          <mesh position={[-0.48, 0.26, 0]}>
            <boxGeometry args={[0.08, 0.09, 1.95]} />
            <meshStandardMaterial color="#8c542c" flatShading roughness={0.9} />
          </mesh>
          <mesh position={[0.48, 0.26, 0]}>
            <boxGeometry args={[0.08, 0.09, 1.95]} />
            <meshStandardMaterial color="#8c542c" flatShading roughness={0.9} />
          </mesh>
          {[-0.8, 0, 0.8].map((pz) => (
            <group key={pz}>
              <mesh position={[-0.48, 0.14, pz]}>
                <boxGeometry args={[0.09, 0.3, 0.09]} />
                <meshStandardMaterial color="#7a4824" flatShading />
              </mesh>
              <mesh position={[0.48, 0.14, pz]}>
                <boxGeometry args={[0.09, 0.3, 0.09]} />
                <meshStandardMaterial color="#7a4824" flatShading />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* Fluffy drifting low-poly clouds */}
      <group ref={cloudGroupRef}>
        {CLOUDS.map((cloud, idx) => (
          <group key={idx} position={cloud.pos} scale={cloud.scale}>
            <mesh position={[0, 0, 0]}>
              <dodecahedronGeometry args={[0.82, 0]} />
              <meshStandardMaterial color="#ffffff" flatShading roughness={0.96} />
            </mesh>
            <mesh position={[-0.82, -0.15, 0.15]}>
              <dodecahedronGeometry args={[0.6, 0]} />
              <meshStandardMaterial color="#fff9ee" flatShading roughness={0.96} />
            </mesh>
            <mesh position={[0.82, -0.12, -0.1]}>
              <dodecahedronGeometry args={[0.66, 0]} />
              <meshStandardMaterial color="#fff9ee" flatShading roughness={0.96} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
