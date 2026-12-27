"use client";

import { getTerrainHeight } from "@/data/worldLayout3d";
import {
  MEADOW_TRAIL_MARKERS,
  SHORELINE_DRIFTWOOD,
} from "@/data/islandDressing3d";

/**
 * Restrained environmental storytelling accents seated directly on getTerrainHeight(x, z).
 * - Weathered driftwood logs nestled along the warm sandy shoreline
 * - Small painted wooden trail markers at meadow forks
 * Zero new assets, zero textures, minimal draw calls.
 */
export function IslandDressing3D() {
  return (
    <group name="island-environmental-dressing">
      {SHORELINE_DRIFTWOOD.map((log, idx) => {
        const y = getTerrainHeight(log.x, log.z);
        return (
          <group
            key={`log-${idx}`}
            position={[log.x, y + log.radius * 0.65, log.z]}
            rotation={[0.04, log.rotationY, Math.PI / 2 - 0.06]}
          >
            <mesh>
              <cylinderGeometry
                args={[log.radius * 0.82, log.radius, log.length, 7]}
              />
              <meshStandardMaterial color="#b38d68" roughness={0.95} />
            </mesh>
            {/* Tiny broken side twig for an organic fallen-branch silhouette */}
            <mesh
              position={[0.04, log.length * 0.16, log.radius * 0.85]}
              rotation={[0.7, 0.2, 0.35]}
            >
              <cylinderGeometry args={[0.022, 0.036, 0.24, 5]} />
              <meshStandardMaterial color="#9e7a56" roughness={0.95} />
            </mesh>
          </group>
        );
      })}

      {MEADOW_TRAIL_MARKERS.map((marker, idx) => {
        const y = getTerrainHeight(marker.x, marker.z);
        return (
          <group
            key={`marker-${idx}`}
            position={[marker.x, y, marker.z]}
            rotation={[0, marker.rotationY, 0]}
          >
            <mesh position={[0, 0.22, 0]}>
              <cylinderGeometry args={[0.036, 0.046, 0.44, 6]} />
              <meshStandardMaterial color="#875832" roughness={0.92} />
            </mesh>
            <mesh position={[0.09, 0.36, 0]}>
              <boxGeometry args={[0.24, 0.11, 0.04]} />
              <meshStandardMaterial color="#f5e6cb" roughness={0.88} />
            </mesh>
            <mesh position={[0.17, 0.36, 0.024]}>
              <cylinderGeometry args={[0.028, 0.028, 0.015, 8]} />
              <meshStandardMaterial color={marker.accent} roughness={0.62} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
