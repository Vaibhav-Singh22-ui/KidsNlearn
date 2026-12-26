"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3, type Group } from "three";
import {
  FOX_HOME_POSITION_3D,
  FOX_HUB_WAYPOINT_3D,
  FOX_LOOK_TARGETS_3D,
  FOX_VISIT_OFFSETS_3D,
  getTerrainHeight,
} from "@/data/worldLayout3d";
import type { CharacterState, LocationId } from "@/domain/types";

type FoxMascot3DProps = {
  characterState: CharacterState;
  targetLocationId: LocationId | null;
  reducedMotion: boolean;
  onGreet: () => void;
};

/**
 * Stylized low-poly 3D representation of our original orange fox cub
 * with the teal bandana and cream-tipped tail.
 * Follows unobstructed waypoint paths through the central meadow hub and
 * queries getTerrainHeight(x, z) so it never floats or clips through landmarks.
 */
export function FoxMascot3D({
  characterState,
  targetLocationId,
  reducedMotion,
  onGreet,
}: FoxMascot3DProps) {
  const rootRef = useRef<Group>(null);
  const bodyRef = useRef<Group>(null);
  const tailRef = useRef<Group>(null);

  const waypointsRef = useRef<Vector3[]>([]);
  const lastTargetRef = useRef<LocationId | null>(null);
  const currentTargetVec = useRef(new Vector3(...FOX_HOME_POSITION_3D));

  // Build safe 2-step waypoint path whenever selected destination changes.
  useEffect(() => {
    if (lastTargetRef.current === targetLocationId) return;
    lastTargetRef.current = targetLocationId;

    const finalDest = targetLocationId
      ? FOX_VISIT_OFFSETS_3D[targetLocationId]
      : FOX_HOME_POSITION_3D;

    const destVec = new Vector3(...finalDest);
    const hubVec = new Vector3(...FOX_HUB_WAYPOINT_3D);

    const root = rootRef.current;
    if (root && root.position.distanceTo(destVec) > 2.4) {
      waypointsRef.current = [hubVec, destVec];
    } else {
      waypointsRef.current = [destVec];
    }
  }, [targetLocationId]);

  useFrame((state, rawDelta) => {
    const root = rootRef.current;
    const body = bodyRef.current;
    if (!root || !body) return;

    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    let isWalking = false;

    if (waypointsRef.current.length > 0) {
      const next = waypointsRef.current[0];
      currentTargetVec.current.copy(next);
      const dx = next.x - root.position.x;
      const dz = next.z - root.position.z;
      const dist = Math.hypot(dx, dz);

      if (dist > 0.1) {
        isWalking = true;
        if (reducedMotion) {
          root.position.x = next.x;
          root.position.z = next.z;
        } else {
          const speed = 2.6;
          const step = Math.min(dist, delta * speed);
          root.position.x += (dx / dist) * step;
          root.position.z += (dz / dist) * step;
          const desiredAngle = Math.atan2(dx, dz);
          let diff = desiredAngle - root.rotation.y;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          root.rotation.y += diff * Math.min(1, delta * 8);
        }
      } else {
        waypointsRef.current.shift();
      }
    } else if (targetLocationId) {
      // Gently turn toward the visited landmark without overlapping it
      const look = FOX_LOOK_TARGETS_3D[targetLocationId];
      const dx = look[0] - root.position.x;
      const dz = look[2] - root.position.z;
      const desiredAngle = Math.atan2(dx, dz);
      let diff = desiredAngle - root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      root.rotation.y += diff * Math.min(1, delta * 4);
    }

    // Always seat fox feet flush on the sculpted terrain
    root.position.y = getTerrainHeight(root.position.x, root.position.z);

    if (reducedMotion) {
      body.position.y = 0;
      body.rotation.set(0, 0, 0);
      return;
    }

    if (characterState === "celebrating") {
      body.position.y = Math.abs(Math.sin(t * 6.2)) * 0.38;
      body.rotation.y = Math.sin(t * 3.4) * 0.36;
      body.rotation.z = Math.sin(t * 6.2) * 0.08;
    } else if (characterState === "happy") {
      body.position.y = Math.abs(Math.sin(t * 5.0)) * 0.24;
      body.rotation.y = 0;
      body.rotation.z = Math.sin(t * 5.0) * 0.06;
    } else if (isWalking) {
      body.position.y = Math.abs(Math.sin(t * 8.5)) * 0.12;
      body.rotation.z = Math.sin(t * 8.5) * 0.06;
      body.rotation.y = 0;
    } else {
      body.position.y = Math.sin(t * 2.0) * 0.035;
      body.rotation.y = Math.sin(t * 0.75) * 0.1;
      body.rotation.z = 0;
    }

    if (tailRef.current) {
      const wagSpeed =
        characterState === "happy" || characterState === "celebrating"
          ? 8.2
          : isWalking
            ? 6.2
            : 2.5;
      tailRef.current.rotation.y = Math.sin(t * wagSpeed) * 0.34;
    }
  });

  return (
    <group
      ref={rootRef}
      position={FOX_HOME_POSITION_3D}
      onClick={(e) => {
        e.stopPropagation();
        onGreet();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* Soft ground contact shadow disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <circleGeometry args={[0.42, 14]} />
        <meshBasicMaterial color="#3c6636" transparent opacity={0.32} />
      </mesh>

      <group ref={bodyRef}>
        <mesh position={[0, 0.38, 0]}>
          <sphereGeometry args={[0.34, 12, 10]} />
          <meshStandardMaterial color="#eb7231" flatShading roughness={0.78} />
        </mesh>

        <mesh position={[0, 0.35, 0.16]} scale={[0.78, 0.85, 0.6]}>
          <sphereGeometry args={[0.26, 10, 8]} />
          <meshStandardMaterial color="#fff5e6" flatShading roughness={0.85} />
        </mesh>

        <mesh position={[-0.14, 0.1, 0.1]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#5a3820" flatShading />
        </mesh>
        <mesh position={[0.14, 0.1, 0.1]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#5a3820" flatShading />
        </mesh>

        <mesh position={[-0.31, 0.42, 0.1]} rotation={[0, 0, 0.45]}>
          <capsuleGeometry args={[0.07, 0.16, 4, 6]} />
          <meshStandardMaterial color="#5a3820" flatShading />
        </mesh>
        <mesh position={[0.32, 0.56, 0.1]} rotation={[0, 0, -0.7]}>
          <capsuleGeometry args={[0.07, 0.18, 4, 6]} />
          <meshStandardMaterial color="#5a3820" flatShading />
        </mesh>

        {/* Signature teal explorer bandana */}
        <mesh position={[0, 0.62, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.24, 0.065, 6, 12]} />
          <meshStandardMaterial color="#1e8fa8" flatShading roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.52, 0.25]} rotation={[0.25, 0, Math.PI]}>
          <coneGeometry args={[0.18, 0.24, 3]} />
          <meshStandardMaterial color="#1e8fa8" flatShading roughness={0.7} />
        </mesh>

        <mesh position={[0, 0.9, 0.02]}>
          <sphereGeometry args={[0.35, 14, 12]} />
          <meshStandardMaterial color="#f07938" flatShading roughness={0.75} />
        </mesh>

        <mesh position={[-0.18, 0.82, 0.2]} scale={[1, 0.68, 0.65]}>
          <sphereGeometry args={[0.18, 10, 8]} />
          <meshStandardMaterial color="#fff5e6" flatShading roughness={0.85} />
        </mesh>
        <mesh position={[0.18, 0.82, 0.2]} scale={[1, 0.68, 0.65]}>
          <sphereGeometry args={[0.18, 10, 8]} />
          <meshStandardMaterial color="#fff5e6" flatShading roughness={0.85} />
        </mesh>

        <mesh position={[0, 0.81, 0.31]} scale={[0.85, 0.72, 0.9]}>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshStandardMaterial color="#fff5e6" flatShading />
        </mesh>
        <mesh position={[0, 0.83, 0.4]}>
          <sphereGeometry args={[0.055, 8, 8]} />
          <meshStandardMaterial color="#2b2118" roughness={0.3} />
        </mesh>

        <mesh position={[-0.13, 0.96, 0.3]}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshStandardMaterial color="#2b2118" roughness={0.25} />
        </mesh>
        <mesh position={[0.13, 0.96, 0.3]}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshStandardMaterial color="#2b2118" roughness={0.25} />
        </mesh>

        <mesh position={[-0.22, 1.24, 0.0]} rotation={[0, 0, 0.28]}>
          <coneGeometry args={[0.14, 0.32, 4]} />
          <meshStandardMaterial color="#e06526" flatShading />
        </mesh>
        <mesh position={[0.22, 1.24, 0.0]} rotation={[0, 0, -0.28]}>
          <coneGeometry args={[0.14, 0.32, 4]} />
          <meshStandardMaterial color="#e06526" flatShading />
        </mesh>
        <mesh position={[-0.21, 1.22, 0.07]} rotation={[0, 0, 0.28]}>
          <coneGeometry args={[0.075, 0.2, 4]} />
          <meshStandardMaterial color="#fff5e6" flatShading />
        </mesh>
        <mesh position={[0.21, 1.22, 0.07]} rotation={[0, 0, -0.28]}>
          <coneGeometry args={[0.075, 0.2, 4]} />
          <meshStandardMaterial color="#fff5e6" flatShading />
        </mesh>

        <group ref={tailRef} position={[0, 0.32, -0.28]}>
          <mesh position={[0, 0.12, -0.22]} rotation={[-0.75, 0, 0]}>
            <coneGeometry args={[0.18, 0.56, 7]} />
            <meshStandardMaterial color="#eb7231" flatShading roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.28, -0.38]}>
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshStandardMaterial color="#fff5e6" flatShading roughness={0.88} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
