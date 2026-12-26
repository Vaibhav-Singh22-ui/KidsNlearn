"use client";

import { useLayoutEffect, useRef } from "react";
import { Color, Object3D, type InstancedMesh } from "three";
import { getTerrainHeight } from "@/data/worldLayout3d";

const ROUND_TREES: { x: number; z: number; scale: number; tint: string }[] = [
  { x: -5.35, z: 0.55, scale: 0.92, tint: "#4e9f59" },
  { x: -5.05, z: -1.8, scale: 1.05, tint: "#5cb165" },
  { x: -4.15, z: -4.25, scale: 1.12, tint: "#479352" },
  { x: -0.95, z: -4.35, scale: 0.94, tint: "#60b567" },
  { x: -4.65, z: 3.45, scale: 0.8, tint: "#52a35d" },
  { x: 0.35, z: 4.15, scale: 0.82, tint: "#58aa62" },
  { x: 4.9, z: -3.55, scale: 0.9, tint: "#4e9f59" },
];

const PINE_TREES: { x: number; z: number; scale: number }[] = [
  { x: -1.85, z: -4.8, scale: 1.05 },
  { x: 2.35, z: -4.15, scale: 0.92 },
  { x: 5.0, z: -2.1, scale: 0.85 },
  { x: 3.9, z: -4.55, scale: 0.96 },
];

const BUSHES: { x: number; z: number; scale: number }[] = [
  { x: -4.6, z: 1.45, scale: 0.42 },
  { x: -2.9, z: 3.35, scale: 0.36 },
  { x: -0.75, z: 3.25, scale: 0.38 },
  { x: 2.05, z: -0.1, scale: 0.36 },
  { x: -1.55, z: -3.5, scale: 0.42 },
  { x: 2.9, z: -2.4, scale: 0.34 },
  { x: 4.2, z: -2.2, scale: 0.38 },
];

const ROCKS: { x: number; z: number; scale: number }[] = [
  { x: -5.5, z: 2.1, scale: 0.46 },
  { x: -2.35, z: 4.25, scale: 0.38 },
  { x: 1.85, z: 4.35, scale: 0.4 },
  { x: 5.15, z: -0.15, scale: 0.46 },
  { x: 4.8, z: -1.15, scale: 0.34 },
  { x: 0.4, z: -2.8, scale: 0.36 },
];

const FLOWERS: { x: number; z: number; color: string }[] = [
  { x: -2.75, z: 2.9, color: "#f5a623" },
  { x: -2.4, z: 3.2, color: "#fb4616" },
  { x: -4.2, z: 1.2, color: "#fff3d6" },
  { x: 0.35, z: -0.35, color: "#f5a623" },
  { x: 1.9, z: 0.0, color: "#fb4616" },
  { x: 2.1, z: 0.65, color: "#e65c7a" },
  { x: 0.55, z: 1.65, color: "#fff3d6" },
  { x: 1.75, z: 1.55, color: "#f5a623" },
  { x: -1.75, z: -1.65, color: "#e65c7a" },
  { x: -0.75, z: -2.25, color: "#f5a623" },
  { x: 3.1, z: -2.3, color: "#fff3d6" },
  { x: 4.25, z: -2.6, color: "#fb4616" },
  { x: -0.2, z: 2.8, color: "#f5a623" },
  { x: 1.1, z: 3.1, color: "#e65c7a" },
];

/**
 * Instanced low-poly vegetation & boulders seated precisely on getTerrainHeight(x, z),
 * keeping draw calls minimal for entry-level Android devices.
 */
export function IslandProps() {
  const trunkRef = useRef<InstancedMesh>(null);
  const foliageRef = useRef<InstancedMesh>(null);
  const pineTrunkRef = useRef<InstancedMesh>(null);
  const pineLowRef = useRef<InstancedMesh>(null);
  const pineHighRef = useRef<InstancedMesh>(null);
  const bushRef = useRef<InstancedMesh>(null);
  const rockRef = useRef<InstancedMesh>(null);
  const flowerRef = useRef<InstancedMesh>(null);

  useLayoutEffect(() => {
    const dummy = new Object3D();
    const color = new Color();

    if (trunkRef.current && foliageRef.current) {
      ROUND_TREES.forEach((tree, i) => {
        const y = getTerrainHeight(tree.x, tree.z);
        dummy.position.set(tree.x, y + 0.48 * tree.scale, tree.z);
        dummy.scale.setScalar(tree.scale);
        dummy.rotation.set(0, i * 0.9, 0);
        dummy.updateMatrix();
        trunkRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(tree.x, y + 1.24 * tree.scale, tree.z);
        dummy.scale.set(tree.scale * 0.98, tree.scale * 1.08, tree.scale * 0.98);
        dummy.rotation.set(0, i * 1.3, 0);
        dummy.updateMatrix();
        foliageRef.current!.setMatrixAt(i, dummy.matrix);
        foliageRef.current!.setColorAt(i, color.set(tree.tint));
      });
      trunkRef.current.instanceMatrix.needsUpdate = true;
      foliageRef.current.instanceMatrix.needsUpdate = true;
      if (foliageRef.current.instanceColor) {
        foliageRef.current.instanceColor.needsUpdate = true;
      }
    }

    if (pineTrunkRef.current && pineLowRef.current && pineHighRef.current) {
      PINE_TREES.forEach((p, i) => {
        const y = getTerrainHeight(p.x, p.z);
        dummy.position.set(p.x, y + 0.4 * p.scale, p.z);
        dummy.scale.setScalar(p.scale);
        dummy.rotation.set(0, i * 0.8, 0);
        dummy.updateMatrix();
        pineTrunkRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(p.x, y + 1.05 * p.scale, p.z);
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        pineLowRef.current!.setMatrixAt(i, dummy.matrix);

        dummy.position.set(p.x, y + 1.68 * p.scale, p.z);
        dummy.scale.setScalar(p.scale * 0.78);
        dummy.updateMatrix();
        pineHighRef.current!.setMatrixAt(i, dummy.matrix);
      });
      pineTrunkRef.current.instanceMatrix.needsUpdate = true;
      pineLowRef.current.instanceMatrix.needsUpdate = true;
      pineHighRef.current.instanceMatrix.needsUpdate = true;
    }

    if (bushRef.current) {
      BUSHES.forEach((b, i) => {
        const y = getTerrainHeight(b.x, b.z);
        dummy.position.set(b.x, y + b.scale * 0.35, b.z);
        dummy.scale.set(b.scale * 1.25, b.scale * 0.82, b.scale * 1.1);
        dummy.rotation.set(0, i * 1.1, 0);
        dummy.updateMatrix();
        bushRef.current!.setMatrixAt(i, dummy.matrix);
      });
      bushRef.current.instanceMatrix.needsUpdate = true;
    }

    if (rockRef.current) {
      ROCKS.forEach((r, i) => {
        const y = getTerrainHeight(r.x, r.z);
        dummy.position.set(r.x, y + r.scale * 0.2, r.z);
        dummy.scale.set(r.scale * 1.2, r.scale * 0.68, r.scale);
        dummy.rotation.set(0.15 * i, 1.1 * i, 0.08);
        dummy.updateMatrix();
        rockRef.current!.setMatrixAt(i, dummy.matrix);
      });
      rockRef.current.instanceMatrix.needsUpdate = true;
    }

    if (flowerRef.current) {
      FLOWERS.forEach((f, i) => {
        const y = getTerrainHeight(f.x, f.z);
        dummy.position.set(f.x, y + 0.09, f.z);
        dummy.scale.setScalar(0.16);
        dummy.rotation.set(0, i * 0.7, 0);
        dummy.updateMatrix();
        flowerRef.current!.setMatrixAt(i, dummy.matrix);
        flowerRef.current!.setColorAt(i, color.set(f.color));
      });
      flowerRef.current.instanceMatrix.needsUpdate = true;
      if (flowerRef.current.instanceColor) {
        flowerRef.current.instanceColor.needsUpdate = true;
      }
    }
  }, []);

  return (
    <group>
      <instancedMesh
        ref={trunkRef}
        args={[undefined, undefined, ROUND_TREES.length]}
      >
        <cylinderGeometry args={[0.13, 0.21, 0.98, 6]} />
        <meshStandardMaterial color="#8a5632" flatShading roughness={0.92} />
      </instancedMesh>

      <instancedMesh
        ref={foliageRef}
        args={[undefined, undefined, ROUND_TREES.length]}
      >
        <dodecahedronGeometry args={[0.74, 1]} />
        <meshStandardMaterial flatShading roughness={0.86} />
      </instancedMesh>

      <instancedMesh
        ref={pineTrunkRef}
        args={[undefined, undefined, PINE_TREES.length]}
      >
        <cylinderGeometry args={[0.1, 0.16, 0.82, 6]} />
        <meshStandardMaterial color="#7e4f2c" flatShading roughness={0.92} />
      </instancedMesh>
      <instancedMesh
        ref={pineLowRef}
        args={[undefined, undefined, PINE_TREES.length]}
      >
        <coneGeometry args={[0.68, 1.05, 6]} />
        <meshStandardMaterial color="#3d864c" flatShading roughness={0.88} />
      </instancedMesh>
      <instancedMesh
        ref={pineHighRef}
        args={[undefined, undefined, PINE_TREES.length]}
      >
        <coneGeometry args={[0.58, 0.95, 6]} />
        <meshStandardMaterial color="#4e9e5c" flatShading roughness={0.86} />
      </instancedMesh>

      <instancedMesh ref={bushRef} args={[undefined, undefined, BUSHES.length]}>
        <dodecahedronGeometry args={[0.85, 0]} />
        <meshStandardMaterial color="#5eb062" flatShading roughness={0.88} />
      </instancedMesh>

      <instancedMesh ref={rockRef} args={[undefined, undefined, ROCKS.length]}>
        <dodecahedronGeometry args={[0.65, 0]} />
        <meshStandardMaterial color="#b2b7ae" flatShading roughness={0.95} />
      </instancedMesh>

      <instancedMesh
        ref={flowerRef}
        args={[undefined, undefined, FLOWERS.length]}
      >
        <dodecahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial flatShading roughness={0.74} />
      </instancedMesh>
    </group>
  );
}
