"use client";

import { Component, Suspense, useEffect, useMemo, type ReactNode } from "react";
import { useGLTF } from "@react-three/drei";
import {
  Color,
  DoubleSide,
  Euler,
  FrontSide,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  NoColorSpace,
  Quaternion,
  SRGBColorSpace,
  Vector3,
  type BufferGeometry,
  type Material,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { COTTAGE_MATERIAL_RULES } from "@/data/discoveryCottage3d";
import { VEGETATION_MATERIAL_RULES } from "@/data/worldVegetation3d";

/**
 * Pure placement record shared by all modular landmarks (Color Garden, Lagoon Dock, Puzzle Hill).
 */
export type ModularPiecePlacement = {
  url: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  /** Hint selects VEGETATION_MATERIAL_RULES vs COTTAGE_MATERIAL_RULES */
  kind?: "nature" | "village";
};

type MergedBatch = {
  key: string;
  geometry: BufferGeometry;
  material: MeshStandardMaterial;
};

const DOUBLE_SIDED_VILLAGE = new Set([
  "MI_WoodTrim",
  "MI_WoodTrim_Wear",
  "MI_Vine",
]);

function tuneLandmarkMaterial(
  raw: Material,
  kind: "nature" | "village"
): MeshStandardMaterial {
  const source = raw as MeshStandardMaterial;
  const mat = source.clone();

  if (mat.map) mat.map.colorSpace = SRGBColorSpace;
  if (mat.normalMap) mat.normalMap.colorSpace = NoColorSpace;
  if (mat.roughnessMap) mat.roughnessMap.colorSpace = NoColorSpace;
  if (mat.metalnessMap) mat.metalnessMap.colorSpace = NoColorSpace;

  if (kind === "nature") {
    const rule = VEGETATION_MATERIAL_RULES[mat.name] ?? {};
    if (rule.forceOpaque) {
      mat.alphaTest = 0;
      mat.transparent = false;
      mat.depthWrite = true;
    } else if (rule.alphaTest !== undefined) {
      mat.alphaTest = rule.alphaTest;
      mat.transparent = false;
      mat.depthWrite = true;
    }
    if (rule.roughness !== undefined) mat.roughness = rule.roughness;
    if (rule.emissive && rule.emissiveIntensity !== undefined) {
      mat.emissive = new Color(rule.emissive);
      mat.emissiveIntensity = rule.emissiveIntensity;
    }
    mat.metalness = 0;
    mat.side = rule.frontSideOnly ? FrontSide : DoubleSide;
  } else {
    const rule = COTTAGE_MATERIAL_RULES[mat.name] ?? {};
    if (rule.forceOpaque) {
      mat.alphaTest = 0;
      mat.transparent = false;
      mat.depthWrite = true;
    } else if (rule.alphaTest !== undefined) {
      mat.alphaTest = rule.alphaTest;
      mat.transparent = false;
      mat.depthWrite = true;
    }
    if (rule.color) mat.color = new Color(rule.color);
    if (rule.emissive && rule.emissiveIntensity !== undefined) {
      mat.emissive = new Color(rule.emissive);
      mat.emissiveIntensity = rule.emissiveIntensity;
    }
    mat.metalness = rule.metalness ?? 0;
    mat.roughness = rule.roughness ?? 0.9;
    mat.side =
      rule.doubleSided || DOUBLE_SIDED_VILLAGE.has(mat.name)
        ? DoubleSide
        : FrontSide;
  }

  mat.needsUpdate = true;
  return mat;
}

function normalizeForMerge(
  source: BufferGeometry,
  worldMatrix: Matrix4
): BufferGeometry {
  const geo = source.index ? source.toNonIndexed() : source.clone();
  geo.applyMatrix4(worldMatrix);
  if (!geo.attributes.normal) {
    geo.computeVertexNormals();
  }
  // Keep strictly matching common attributes so mergeGeometries never rejects a batch.
  for (const attr of Object.keys(geo.attributes)) {
    if (attr !== "position" && attr !== "normal" && attr !== "uv") {
      geo.deleteAttribute(attr);
    }
  }
  return geo;
}

function MergedPiecesInner({ pieces }: { pieces: ModularPiecePlacement[] }) {
  const uniqueUrls = useMemo(
    () => Array.from(new Set(pieces.map((p) => p.url))),
    [pieces]
  );

  // Loaded & cached once by drei; passing a stable URL list guarantees 1 cached fetch per asset.
  const loaded = useGLTF(uniqueUrls);

  const batches = useMemo<MergedBatch[]>(() => {
    const gltfByUrl = new Map<string, (typeof loaded)[number]>();
    uniqueUrls.forEach((url, idx) => {
      gltfByUrl.set(url, loaded[idx]);
    });

    const buckets = new Map<
      string,
      {
        rawMat: Material;
        kind: "nature" | "village";
        geos: BufferGeometry[];
      }
    >();

    const pieceMatrix = new Matrix4();
    const childMatrix = new Matrix4();
    const combinedMatrix = new Matrix4();
    const posVec = new Vector3();
    const quat = new Quaternion();
    const euler = new Euler();
    const scaleVec = new Vector3();

    for (const piece of pieces) {
      const gltf = gltfByUrl.get(piece.url);
      if (!gltf) continue;
      const kind = piece.kind ?? "village";

      posVec.set(...piece.position);
      const rot = piece.rotation ?? [0, 0, 0];
      euler.set(rot[0], rot[1], rot[2]);
      quat.setFromEuler(euler);
      if (typeof piece.scale === "number") {
        scaleVec.setScalar(piece.scale);
      } else if (Array.isArray(piece.scale)) {
        scaleVec.set(...piece.scale);
      } else {
        scaleVec.setScalar(1);
      }
      pieceMatrix.compose(posVec, quat, scaleVec);

      gltf.scene.updateMatrixWorld(true);
      gltf.scene.traverse((obj) => {
        if (!(obj instanceof Mesh)) return;
        const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
        if (!mat) return;
        const bucketKey = `${kind}:${mat.name}`;

        childMatrix.copy(obj.matrixWorld);
        combinedMatrix.multiplyMatrices(pieceMatrix, childMatrix);

        const normalized = normalizeForMerge(obj.geometry, combinedMatrix);
        let bucket = buckets.get(bucketKey);
        if (!bucket) {
          bucket = { rawMat: mat, kind, geos: [] };
          buckets.set(bucketKey, bucket);
        }
        bucket.geos.push(normalized);
      });
    }

    const out: MergedBatch[] = [];
    for (const [key, bucket] of buckets) {
      const allHaveUv = bucket.geos.every((g) => Boolean(g.attributes.uv));
      if (!allHaveUv) {
        for (const g of bucket.geos) g.deleteAttribute("uv");
      }

      const merged = mergeGeometries(bucket.geos, false);
      for (const g of bucket.geos) g.dispose();

      if (!merged) continue;
      merged.computeBoundingSphere();

      out.push({
        key,
        geometry: merged,
        material: tuneLandmarkMaterial(bucket.rawMat, bucket.kind),
      });
    }

    return out;
  }, [loaded, pieces, uniqueUrls]);

  useEffect(() => {
    return () => {
      for (const b of batches) {
        b.geometry.dispose();
        b.material.dispose();
      }
    };
  }, [batches]);

  return (
    <group>
      {batches.map((b) => (
        <mesh key={b.key} geometry={b.geometry} material={b.material} />
      ))}
    </group>
  );
}

class LandmarkErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Reusable modular landmark renderer with automatic static-mesh merging by material.
 * Collapses dozens of static GLTF props into ~1 draw call per unique material,
 * while keeping dynamic/animated accents (children) independently animatable.
 */
export function ModularLandmark3D({
  pieces,
  fallback,
  children,
}: {
  pieces: ModularPiecePlacement[];
  fallback: ReactNode;
  children?: ReactNode;
}) {
  return (
    <LandmarkErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <MergedPiecesInner pieces={pieces} />
        {children}
      </Suspense>
    </LandmarkErrorBoundary>
  );
}
