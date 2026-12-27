"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  Object3D,
  Vector3,
  type InstancedMesh,
} from "three";
import { getTerrainHeight } from "@/data/worldLayout3d";
import {
  STARTER_ISLAND_PATHS,
  WORLD_PATH_STYLES,
  type WorldPathDef,
} from "@/data/worldPaths3d";

type DecorTransform = {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  sx: number;
  sy: number;
  sz: number;
  color: string;
};

/**
 * Builds a terrain-hugging feathered-edge ribbon mesh for one woodland trail.
 * Five columns across the width (left-edge, left-mid, center-crown, right-mid, right-edge)
 * sample getTerrainHeight(x, z) directly so paths contour cleanly over hills & slopes.
 */
function buildPathRibbonGeometry(def: WorldPathDef): {
  geometry: BufferGeometry;
  stones: DecorTransform[];
  pebbles: DecorTransform[];
} {
  const palette = WORLD_PATH_STYLES[def.style];
  const colorCenter = new Color(palette.center);
  const colorMid = new Color(palette.mid);
  const colorEdge = new Color(palette.edge);

  const curvePts = def.controlPoints.map(([x, z]) => new Vector3(x, 0, z));
  const curve = new CatmullRomCurve3(curvePts, Boolean(def.closed), "catmullrom", 0.5);
  const totalLen = curve.getLength();

  const cols = 5;
  const colFracs = [-1, -0.58, 0, 0.58, 1];
  const colLift = [0.014, 0.042, 0.052, 0.042, 0.014];
  const colColors = [colorEdge, colorMid, colorCenter, colorMid, colorEdge];

  const rows = def.segments;
  const positions = new Float32Array((rows + 1) * cols * 3);
  const colors = new Float32Array((rows + 1) * cols * 3);
  const indices: number[] = [];

  const pt = new Vector3();
  const tan = new Vector3();
  const right = new Vector3();
  const tmpColor = new Color();

  for (let r = 0; r <= rows; r++) {
    const t = r / rows;
    curve.getPointAt(t, pt);
    curve.getTangentAt(t, tan);
    right.set(-tan.z, 0, tan.x).normalize();

    // Subtle organic width wobble (±10%) and soft end taper so trails feel hand-worn
    const endTaper =
      def.closed ? 1 : Math.min(1, Math.min(t, 1 - t) * 7.5 + 0.62);
    const wobble =
      1 +
      Math.sin(t * Math.PI * 6.5 + def.width * 9) * 0.08 +
      Math.cos(t * Math.PI * 11 + def.segments) * 0.04;
    const halfW = (def.width * 0.5) * wobble * endTaper;

    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const offset = colFracs[c] * halfW;
      const wx = pt.x + right.x * offset;
      const wz = pt.z + right.z * offset;
      const wy = getTerrainHeight(wx, wz) + colLift[c];

      positions[idx * 3] = wx;
      positions[idx * 3 + 1] = wy;
      positions[idx * 3 + 2] = wz;

      // Subtle warm patch variation along arc length
      const patchShift = 0.94 + Math.sin(t * Math.PI * 9 + c * 0.7) * 0.06;
      tmpColor.copy(colColors[c]).multiplyScalar(patchShift);
      colors[idx * 3] = tmpColor.r;
      colors[idx * 3 + 1] = tmpColor.g;
      colors[idx * 3 + 2] = tmpColor.b;
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = r * cols + c;
      const b = a + 1;
      const cc = a + cols;
      const d = cc + 1;
      // CCW winding viewed from +Y so computed normals point straight UP (+Y), never culled!
      indices.push(a, b, cc, b, d, cc);
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("color", new BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  // Deterministic restrained embedded stones & edge pebbles (never carpets the whole trail)
  const stones: DecorTransform[] = [];
  if (def.embeddedStoneSpacing > 0 && totalLen > 0.8) {
    const count = Math.floor(totalLen / def.embeddedStoneSpacing);
    for (let i = 1; i <= count; i++) {
      const t = (i + 0.15 * Math.sin(i * 2.7)) / (count + 1);
      if (t <= 0.08 || t >= 0.92) continue;
      curve.getPointAt(t, pt);
      curve.getTangentAt(t, tan);
      right.set(-tan.z, 0, tan.x).normalize();

      const side = Math.sin(i * 3.1 + def.width * 5) * def.width * 0.2;
      const wx = pt.x + right.x * side;
      const wz = pt.z + right.z * side;
      const wy = getTerrainHeight(wx, wz) + 0.03;
      const base = 0.095 + ((i * 37) % 10) * 0.006;
      stones.push({
        x: wx,
        y: wy,
        z: wz,
        rx: 0.04,
        ry: i * 1.17,
        rz: -0.04,
        sx: base * 1.35,
        sy: 0.032,
        sz: base * 1.05,
        color: palette.stone,
      });
    }
  }

  const pebbles: DecorTransform[] = [];
  if (def.edgePebbleSpacing > 0 && totalLen > 0.8) {
    const count = Math.floor(totalLen / def.edgePebbleSpacing);
    for (let i = 1; i <= count; i++) {
      const t = i / (count + 1);
      if (t <= 0.06 || t >= 0.94) continue;
      curve.getPointAt(t, pt);
      curve.getTangentAt(t, tan);
      right.set(-tan.z, 0, tan.x).normalize();

      const sideSign = i % 2 === 0 ? 1 : -1;
      const distOut = def.width * (0.44 + ((i * 19) % 7) * 0.025);
      const wx = pt.x + right.x * sideSign * distOut;
      const wz = pt.z + right.z * sideSign * distOut;
      const wy = getTerrainHeight(wx, wz) + 0.02;
      const sz = 0.045 + ((i * 23) % 8) * 0.005;
      pebbles.push({
        x: wx,
        y: wy,
        z: wz,
        rx: 0.1 * sideSign,
        ry: i * 1.65,
        rz: 0.08,
        sx: sz * 1.25,
        sy: sz * 0.52,
        sz: sz * 1.05,
        color: i % 3 === 0 ? "#c8c2b2" : "#dfd0b4",
      });
    }
  }

  return { geometry, stones, pebbles };
}

/**
 * Reusable terrain-hugging woodland path network renderer.
 * - Uses CatmullRomCurve3 ribbons sampling getTerrainHeight(x, z) across 5 width columns
 * - Soft feathered vertex colors + polygonOffset to eliminate Z-fighting completely
 * - Single InstancedMesh for embedded stones + single InstancedMesh for edge pebbles
 * - Disposes all procedural BufferGeometries cleanly on unmount.
 */
export function IslandPaths3D({
  paths = STARTER_ISLAND_PATHS,
}: {
  paths?: WorldPathDef[];
}) {
  const stoneRef = useRef<InstancedMesh>(null);
  const pebbleRef = useRef<InstancedMesh>(null);

  const built = useMemo(() => {
    const ribbons: { id: string; geometry: BufferGeometry }[] = [];
    const allStones: DecorTransform[] = [];
    const allPebbles: DecorTransform[] = [];

    for (const def of paths) {
      const res = buildPathRibbonGeometry(def);
      ribbons.push({ id: def.id, geometry: res.geometry });
      allStones.push(...res.stones);
      allPebbles.push(...res.pebbles);
    }
    return { ribbons, allStones, allPebbles };
  }, [paths]);

  useEffect(() => {
    return () => {
      for (const r of built.ribbons) r.geometry.dispose();
    };
  }, [built]);

  useLayoutEffect(() => {
    const dummy = new Object3D();
    const color = new Color();

    if (stoneRef.current && built.allStones.length > 0) {
      built.allStones.forEach((s, i) => {
        dummy.position.set(s.x, s.y, s.z);
        dummy.rotation.set(s.rx, s.ry, s.rz);
        dummy.scale.set(s.sx, s.sy, s.sz);
        dummy.updateMatrix();
        stoneRef.current!.setMatrixAt(i, dummy.matrix);
        stoneRef.current!.setColorAt(i, color.set(s.color));
      });
      stoneRef.current.instanceMatrix.needsUpdate = true;
      if (stoneRef.current.instanceColor) {
        stoneRef.current.instanceColor.needsUpdate = true;
      }
      stoneRef.current.computeBoundingSphere();
    }

    if (pebbleRef.current && built.allPebbles.length > 0) {
      built.allPebbles.forEach((p, i) => {
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(p.rx, p.ry, p.rz);
        dummy.scale.set(p.sx, p.sy, p.sz);
        dummy.updateMatrix();
        pebbleRef.current!.setMatrixAt(i, dummy.matrix);
        pebbleRef.current!.setColorAt(i, color.set(p.color));
      });
      pebbleRef.current.instanceMatrix.needsUpdate = true;
      if (pebbleRef.current.instanceColor) {
        pebbleRef.current.instanceColor.needsUpdate = true;
      }
      pebbleRef.current.computeBoundingSphere();
    }
  }, [built]);

  return (
    <group name="island-path-network">
      {built.ribbons.map((r) => (
        <mesh key={r.id} geometry={r.geometry}>
          <meshStandardMaterial
            vertexColors
            roughness={0.94}
            metalness={0}
            polygonOffset
            polygonOffsetFactor={-2}
            polygonOffsetUnits={-4}
          />
        </mesh>
      ))}

      {built.allStones.length > 0 ? (
        <instancedMesh
          ref={stoneRef}
          args={[undefined, undefined, built.allStones.length]}
        >
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial roughness={0.94} flatShading />
        </instancedMesh>
      ) : null}

      {built.allPebbles.length > 0 ? (
        <instancedMesh
          ref={pebbleRef}
          args={[undefined, undefined, built.allPebbles.length]}
        >
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial roughness={0.92} flatShading />
        </instancedMesh>
      ) : null}
    </group>
  );
}
