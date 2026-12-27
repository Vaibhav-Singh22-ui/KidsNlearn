"use client";

import { useEffect, useMemo } from "react";
import { CatmullRomCurve3, TubeGeometry, Vector3 } from "three";
import { getTerrainHeight } from "@/data/worldLayout3d";

/**
 * Start (hub-to-puzzle-hill end) and End (puzzle-hill-upper-approach start).
 * Every tread, cheek wall, and post queries getTerrainHeight(x, z) directly so
 * ZERO part of the bridge ever floats above the hillside slope.
 */
export const PUZZLE_BRIDGE_START: [number, number] = [2.12, -1.68];
export const PUZZLE_BRIDGE_END: [number, number] = [2.98, -2.52];

const BRIDGE_WIDTH = 0.88;
const STEP_COUNT = 9;
const TREAD_COLORS = ["#d9cab0", "#cdbc9f", "#e0d3bc", "#c9b799"];

type StepData = {
  x: number;
  z: number;
  topY: number;
  blockHeight: number;
  centerY: number;
  color: string;
};

type PostData = {
  x: number;
  z: number;
  topY: number;
  bottomY: number;
};

/**
 * Physically grounded storybook stone-and-timber stepped crossing leading up Puzzle Hill.
 * - Solid carved stone tread blocks embedded >= 0.35m into the actual hill slope
 * - Smooth S-curve elevation from lower path (0.76m) to upper plateau (1.42m)
 * - Finished lower & upper stone landing aprons meeting path endpoints flush
 * - Curved continuous wooden handrails supported by 4 pairs of buried timber posts
 * - Subtle mossy base stones along cheek edges (never obstructing the walkable surface)
 */
export function PuzzleHillBridge3D() {
  const layout = useMemo(() => {
    const [ax, az] = PUZZLE_BRIDGE_START;
    const [bx, bz] = PUZZLE_BRIDGE_END;
    const dx = bx - ax;
    const dz = bz - az;
    const horizLen = Math.hypot(dx, dz);
    const yaw = Math.atan2(dx, dz); // local +Z points from A -> B
    const startH = getTerrainHeight(ax, az);
    const endH = getTerrainHeight(bx, bz);

    // Right-hand perpendicular vector in XZ
    const rx = dz / horizLen;
    const rz = -dx / horizLen;

    const steps: StepData[] = [];
    for (let i = 0; i < STEP_COUNT; i++) {
      const t = i / (STEP_COUNT - 1);
      const x = ax + dx * t;
      const z = az + dz * t;
      const groundC = getTerrainHeight(x, z);
      const groundL = getTerrainHeight(
        x - rx * (BRIDGE_WIDTH * 0.48),
        z - rz * (BRIDGE_WIDTH * 0.48)
      );
      const groundR = getTerrainHeight(
        x + rx * (BRIDGE_WIDTH * 0.48),
        z + rz * (BRIDGE_WIDTH * 0.48)
      );
      const minGround = Math.min(groundC, groundL, groundR);

      // Gentle smoothstep curve hugging above the real slope (+0.035m proud at center)
      const smoothT = t * t * (3 - 2 * t);
      const linearTop = startH + (endH - startH) * (smoothT * 0.65 + t * 0.35);
      const topY = Math.max(linearTop, groundC) + 0.038;

      // Embed solid stone riser at least 0.38m beneath the lowest ground edge
      const bottomY = minGround - 0.38;
      const blockHeight = topY - bottomY;

      steps.push({
        x,
        z,
        topY,
        blockHeight,
        centerY: bottomY + blockHeight / 2,
        color: TREAD_COLORS[i % TREAD_COLORS.length],
      });
    }

    // Cheek walls (solid grounded stone curbs) & 4 pairs of buried wooden handrail posts
    const postTs = [0.02, 0.35, 0.68, 0.98];
    const posts: PostData[] = [];
    const leftRailPts: Vector3[] = [];
    const rightRailPts: Vector3[] = [];

    for (const side of [-1, 1] as const) {
      for (const t of postTs) {
        const px = ax + dx * t + rx * side * (BRIDGE_WIDTH * 0.5 + 0.05);
        const pz = az + dz * t + rz * side * (BRIDGE_WIDTH * 0.5 + 0.05);
        const stepIdx = Math.min(
          STEP_COUNT - 1,
          Math.round(t * (STEP_COUNT - 1))
        );
        const deckY = steps[stepIdx].topY;
        const gY = getTerrainHeight(px, pz);
        const topY = deckY + 0.34;
        const bottomY = Math.min(gY, deckY) - 0.36;
        posts.push({ x: px, z: pz, topY, bottomY });

        const railPt = new Vector3(px, topY - 0.04, pz);
        if (side === -1) leftRailPts.push(railPt);
        else rightRailPts.push(railPt);
      }
    }

    const leftRailGeo = new TubeGeometry(
      new CatmullRomCurve3(leftRailPts),
      20,
      0.032,
      6,
      false
    );
    const rightRailGeo = new TubeGeometry(
      new CatmullRomCurve3(rightRailPts),
      20,
      0.032,
      6,
      false
    );

    // Lower & upper carved landing aprons flush with the dirt/stone paths
    const lowerX = ax - (dx / horizLen) * 0.13;
    const lowerZ = az - (dz / horizLen) * 0.13;
    const lowerGround = getTerrainHeight(lowerX, lowerZ);
    const lowerLanding = {
      x: lowerX,
      z: lowerZ,
      topY: Math.max(startH, lowerGround) + 0.036,
      bottomY: Math.min(startH, lowerGround) - 0.35,
    };
    const upperX = bx + (dx / horizLen) * 0.12;
    const upperZ = bz + (dz / horizLen) * 0.12;
    const upperGround = getTerrainHeight(upperX, upperZ);
    const upperLanding = {
      x: upperX,
      z: upperZ,
      topY: Math.max(endH, upperGround) + 0.036,
      bottomY: Math.min(endH, upperGround) - 0.35,
    };

    // Subtle grounded stone cheek curb blocks beside steps
    const cheeks = steps.flatMap((s, i) =>
      ([-1, 1] as const).map((side) => {
        const cx = s.x + rx * side * (BRIDGE_WIDTH * 0.5 + 0.05);
        const cz = s.z + rz * side * (BRIDGE_WIDTH * 0.5 + 0.05);
        const g = getTerrainHeight(cx, cz);
        const topY = s.topY + 0.06;
        const botY = Math.min(g, s.topY) - 0.38;
        return {
          key: `${i}-${side}`,
          x: cx,
          z: cz,
          h: topY - botY,
          cy: (topY + botY) / 2,
          color: i % 2 === 0 ? "#b8b0a0" : "#aca494",
        };
      })
    );

    return {
      yaw,
      steps,
      posts,
      leftRailGeo,
      rightRailGeo,
      lowerLanding,
      upperLanding,
      cheeks,
      stepDepth: horizLen / (STEP_COUNT - 1) + 0.06,
    };
  }, []);

  useEffect(() => {
    return () => {
      layout.leftRailGeo.dispose();
      layout.rightRailGeo.dispose();
    };
  }, [layout]);

  return (
    <group name="puzzle-hill-stone-bridge">
      {/* Grounded stone lower & upper path-transition landings */}
      <mesh
        position={[
          layout.lowerLanding.x,
          (layout.lowerLanding.topY + layout.lowerLanding.bottomY) / 2,
          layout.lowerLanding.z,
        ]}
        rotation={[0, layout.yaw, 0]}
      >
        <boxGeometry
          args={[
            BRIDGE_WIDTH + 0.22,
            layout.lowerLanding.topY - layout.lowerLanding.bottomY,
            0.28,
          ]}
        />
        <meshStandardMaterial color="#cbbba0" roughness={0.94} />
      </mesh>
      <mesh
        position={[
          layout.upperLanding.x,
          (layout.upperLanding.topY + layout.upperLanding.bottomY) / 2,
          layout.upperLanding.z,
        ]}
        rotation={[0, layout.yaw, 0]}
      >
        <boxGeometry
          args={[
            BRIDGE_WIDTH + 0.22,
            layout.upperLanding.topY - layout.upperLanding.bottomY,
            0.32,
          ]}
        />
        <meshStandardMaterial color="#d2c3aa" roughness={0.94} />
      </mesh>

      {/* Solid grounded stone stepped treads hugging the actual hill profile */}
      {layout.steps.map((s, idx) => (
        <mesh
          key={idx}
          position={[s.x, s.centerY, s.z]}
          rotation={[0, layout.yaw, 0]}
        >
          <boxGeometry args={[BRIDGE_WIDTH, s.blockHeight, layout.stepDepth]} />
          <meshStandardMaterial color={s.color} roughness={0.92} />
        </mesh>
      ))}

      {/* Grounded stone cheek-wall side curbs anchoring both edges into the hillside */}
      {layout.cheeks.map((c) => (
        <mesh
          key={c.key}
          position={[c.x, c.cy, c.z]}
          rotation={[0, layout.yaw, 0]}
        >
          <boxGeometry args={[0.14, c.h, layout.stepDepth + 0.02]} />
          <meshStandardMaterial color={c.color} roughness={0.95} />
        </mesh>
      ))}

      {/* Stout weathered timber handrail posts grounded >= 0.36m deep */}
      {layout.posts.map((p, idx) => {
        const h = p.topY - p.bottomY;
        return (
          <group key={idx}>
            <mesh position={[p.x, p.bottomY + h / 2, p.z]}>
              <cylinderGeometry args={[0.044, 0.052, h, 7]} />
              <meshStandardMaterial color="#7d4f2c" roughness={0.92} />
            </mesh>
            <mesh position={[p.x, p.topY + 0.015, p.z]}>
              <sphereGeometry args={[0.052, 7, 6]} />
              <meshStandardMaterial color="#9c6a3f" roughness={0.86} />
            </mesh>
          </group>
        );
      })}

      {/* Continuous gently curved wooden handrails following the hill slope */}
      <mesh geometry={layout.leftRailGeo}>
        <meshStandardMaterial color="#966136" roughness={0.88} />
      </mesh>
      <mesh geometry={layout.rightRailGeo}>
        <meshStandardMaterial color="#966136" roughness={0.88} />
      </mesh>
    </group>
  );
}
