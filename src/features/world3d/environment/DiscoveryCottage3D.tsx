"use client";

import { Component, Suspense, useEffect, useMemo, type ReactNode } from "react";
import { useGLTF } from "@react-three/drei";
import {
  Color,
  DoubleSide,
  FrontSide,
  Mesh,
  MeshStandardMaterial,
  NoColorSpace,
  SRGBColorSpace,
  type Material,
  type Object3D,
} from "three";
import {
  COTTAGE_MATERIAL_RULES,
  COTTAGE_MODEL_PATHS,
  DISCOVERY_COTTAGE_PIECES,
  DISCOVERY_COTTAGE_TRANSFORM,
  type CottagePartId,
} from "@/data/discoveryCottage3d";

const UNIQUE_PART_IDS = Array.from(
  new Set(DISCOVERY_COTTAGE_PIECES.map((p) => p.part))
);

for (const id of UNIQUE_PART_IDS) {
  useGLTF.preload(COTTAGE_MODEL_PATHS[id]);
}

function tuneCottageMaterial(
  raw: Material,
  created: MeshStandardMaterial[]
): MeshStandardMaterial {
  const source = raw as MeshStandardMaterial;
  const mat = source.clone();
  const rule = COTTAGE_MATERIAL_RULES[mat.name] ?? {};

  // Preserve exact color spaces: sRGB baseColor, linear normal/roughness/ORM
  if (mat.map) mat.map.colorSpace = SRGBColorSpace;
  if (mat.normalMap) mat.normalMap.colorSpace = NoColorSpace;
  if (mat.roughnessMap) mat.roughnessMap.colorSpace = NoColorSpace;
  if (mat.metalnessMap) mat.metalnessMap.colorSpace = NoColorSpace;

  if (rule.forceOpaque) {
    mat.alphaTest = 0;
    mat.transparent = false;
    mat.depthWrite = true;
  } else if (rule.alphaTest !== undefined) {
    mat.alphaTest = rule.alphaTest;
    mat.transparent = false;
    mat.depthWrite = true;
  }

  if (rule.color) {
    mat.color = new Color(rule.color);
  }
  if (rule.emissive && rule.emissiveIntensity !== undefined) {
    mat.emissive = new Color(rule.emissive);
    mat.emissiveIntensity = rule.emissiveIntensity;
  }
  if (rule.metalness !== undefined) mat.metalness = rule.metalness;
  if (rule.roughness !== undefined) mat.roughness = rule.roughness;

  mat.side = rule.doubleSided ? DoubleSide : FrontSide;
  mat.needsUpdate = true;

  created.push(mat);
  return mat;
}

function CottagePartInstance({
  partId,
  position,
  rotationY = 0,
  scale = 1,
}: {
  partId: CottagePartId;
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
}) {
  const gltf = useGLTF(COTTAGE_MODEL_PATHS[partId]);

  const { sceneClone, ownedMaterials } = useMemo(() => {
    const clone: Object3D = gltf.scene.clone(true);
    const created: MeshStandardMaterial[] = [];

    clone.traverse((obj) => {
      if (!(obj instanceof Mesh)) return;
      if (Array.isArray(obj.material)) {
        obj.material = obj.material.map((m) => tuneCottageMaterial(m, created));
      } else if (obj.material) {
        obj.material = tuneCottageMaterial(obj.material, created);
      }
    });

    return { sceneClone: clone, ownedMaterials: created };
  }, [gltf.scene]);

  useEffect(() => {
    return () => {
      for (const m of ownedMaterials) {
        m.dispose();
      }
    };
  }, [ownedMaterials]);

  return (
    <primitive
      object={sceneClone}
      position={position}
      rotation={[0, rotationY, 0]}
      scale={scale}
    />
  );
}

class CottageErrorBoundary extends Component<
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

function DiscoveryCottageAssembly() {
  const { scale, rotationY, plinthHeight } = DISCOVERY_COTTAGE_TRANSFORM;

  return (
    <group rotation={[0, rotationY, 0]}>
      {/* Warm cream-stone plinth seating the modular walls crisply on the meadow pad */}
      <mesh position={[0, plinthHeight / 2, 0]}>
        <boxGeometry args={[1.66, plinthHeight, 1.66]} />
        <meshStandardMaterial color="#dfd4bc" roughness={0.94} />
      </mesh>
      {/* Cozy porch stepping slab aligned under the front arched doorway */}
      <mesh position={[-0.38, 0.06, 0.92]}>
        <boxGeometry args={[0.56, 0.12, 0.34]} />
        <meshStandardMaterial color="#e6d6b5" roughness={0.92} />
      </mesh>

      <group position={[0, plinthHeight, 0]} scale={scale}>
        {DISCOVERY_COTTAGE_PIECES.map((piece, idx) => (
          <CottagePartInstance
            key={`${piece.part}-${idx}`}
            partId={piece.part}
            position={piece.position}
            rotationY={piece.rotationY}
            scale={piece.scale}
          />
        ))}
      </group>
    </group>
  );
}

/**
 * Storybook modular Discovery Cottage assembled from approved Quaternius
 * Medieval Village MegaKit Standard assets, keeping the original primitive
 * cottage as a seamless loading/error fallback.
 */
export function DiscoveryCottage3D({ fallback }: { fallback: ReactNode }) {
  return (
    <CottageErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <DiscoveryCottageAssembly />
      </Suspense>
    </CottageErrorBoundary>
  );
}
