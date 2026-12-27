"use client";

import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  type ReactNode,
  type RefObject,
} from "react";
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
import { COTTAGE_MATERIAL_RULES } from "@/data/discoveryCottage3d";
import { VEGETATION_MATERIAL_RULES } from "@/data/worldVegetation3d";
import {
  STORY_TREEHOUSE_PIECES,
  STORY_TREEHOUSE_TRANSFORM,
  TREEHOUSE_HERO_TREE_PATH,
  TREEHOUSE_MODEL_PATHS,
  type TreehousePartId,
} from "@/data/storyTreehouse3d";

const UNIQUE_PART_IDS = Array.from(
  new Set(STORY_TREEHOUSE_PIECES.map((p) => p.part))
);

for (const id of UNIQUE_PART_IDS) {
  useGLTF.preload(TREEHOUSE_MODEL_PATHS[id]);
}
useGLTF.preload(TREEHOUSE_HERO_TREE_PATH);

function tuneSharedMaterial(
  raw: Material,
  created: MeshStandardMaterial[],
  isTree = false
): MeshStandardMaterial {
  const source = raw as MeshStandardMaterial;
  const mat = source.clone();

  // Preserve exact color spaces: sRGB baseColor, linear normal/roughness/ORM
  if (mat.map) mat.map.colorSpace = SRGBColorSpace;
  if (mat.normalMap) mat.normalMap.colorSpace = NoColorSpace;
  if (mat.roughnessMap) mat.roughnessMap.colorSpace = NoColorSpace;
  if (mat.metalnessMap) mat.metalnessMap.colorSpace = NoColorSpace;

  if (isTree) {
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
    mat.side = rule.frontSideOnly ? FrontSide : DoubleSide;
    if (rule.roughness !== undefined) mat.roughness = rule.roughness;
    if (rule.emissive && rule.emissiveIntensity !== undefined) {
      mat.emissive = new Color(rule.emissive);
      mat.emissiveIntensity = rule.emissiveIntensity;
    }
    mat.metalness = 0;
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
    mat.roughness = rule.roughness ?? 0.88;
    // Wood decks/balconies/stairs benefit from DoubleSide so undersides look solid from low angles
    mat.side =
      rule.doubleSided || mat.name === "MI_WoodTrim" || mat.name === "MI_WoodTrim_Wear"
        ? DoubleSide
        : FrontSide;
  }

  mat.needsUpdate = true;
  created.push(mat);
  return mat;
}

function CachedGltfPiece({
  url,
  position,
  rotation = [0, 0, 0],
  scale = 1,
  isTree = false,
}: {
  url: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  isTree?: boolean;
}) {
  const gltf = useGLTF(url);

  const { sceneClone, ownedMaterials } = useMemo(() => {
    const clone: Object3D = gltf.scene.clone(true);
    const created: MeshStandardMaterial[] = [];

    clone.traverse((obj) => {
      if (!(obj instanceof Mesh)) return;
      if (Array.isArray(obj.material)) {
        obj.material = obj.material.map((m) =>
          tuneSharedMaterial(m, created, isTree)
        );
      } else if (obj.material) {
        obj.material = tuneSharedMaterial(obj.material, created, isTree);
      }
    });

    return { sceneClone: clone, ownedMaterials: created };
  }, [gltf.scene, isTree]);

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
      rotation={rotation}
      scale={scale}
    />
  );
}

class TreehouseErrorBoundary extends Component<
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

const STILT_CORNERS: [number, number][] = [
  [-0.58, 0.58],
  [0.58, 0.58],
  [-0.58, -0.58],
  [0.58, -0.58],
];

function StoryTreehouseAssembly({
  lanternRef,
}: {
  lanternRef?: RefObject<Mesh | null>;
}) {
  const { scale, deckHeight, rotationY, heroTree, lanternPosition } =
    STORY_TREEHOUSE_TRANSFORM;

  return (
    <group rotation={[0, rotationY, 0]}>
      {/* Living cached hero oak tree framing the cabin without hiding its doorway */}
      <CachedGltfPiece
        url={TREEHOUSE_HERO_TREE_PATH}
        position={heroTree.position}
        rotation={[0, heroTree.rotationY, 0]}
        scale={heroTree.scale}
        isTree
      />

      {/* Four solid walnut corner stilts grounding the raised platform securely */}
      {STILT_CORNERS.map(([sx, sz], i) => (
        <mesh key={i} position={[sx, deckHeight / 2 - 0.04, sz]}>
          <boxGeometry args={[0.1, deckHeight + 0.08, 0.1]} />
          <meshStandardMaterial color="#734829" roughness={0.92} />
        </mesh>
      ))}
      {/* Subtle dark-timber rim trim under the plank deck for structural polish */}
      <mesh position={[0, deckHeight - 0.05, 0]}>
        <boxGeometry args={[1.48, 0.09, 1.48]} />
        <meshStandardMaterial color="#6e4427" roughness={0.92} />
      </mesh>

      {/* Modular wooden deck, reading cabin, balcony, stairs, shingle roof & vines */}
      <group position={[0, deckHeight, 0]} scale={scale}>
        {STORY_TREEHOUSE_PIECES.map((piece, idx) => (
          <CachedGltfPiece
            key={`${piece.part}-${idx}`}
            url={TREEHOUSE_MODEL_PATHS[piece.part as TreehousePartId]}
            position={piece.position}
            rotation={piece.rotation}
            scale={piece.scale}
          />
        ))}
      </group>

      {/* Warm gently swaying marigold reading lantern hanging under the porch eave */}
      <group position={lanternPosition}>
        <mesh position={[0, 0.16, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.24, 5]} />
          <meshStandardMaterial color="#5e3a20" />
        </mesh>
        <mesh ref={lanternRef}>
          <sphereGeometry args={[0.15, 10, 10]} />
          <meshStandardMaterial
            color="#ffd166"
            emissive="#f5a623"
            emissiveIntensity={0.46}
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Storybook Story Treehouse reusing cached Quaternius Medieval Village & Nature assets.
 * Preserves the original primitive treehouse as a seamless loading/error rollback fallback.
 */
export function StoryTreehouse3D({
  fallback,
  lanternRef,
}: {
  fallback: ReactNode;
  lanternRef?: RefObject<Mesh | null>;
}) {
  return (
    <TreehouseErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <StoryTreehouseAssembly lanternRef={lanternRef} />
      </Suspense>
    </TreehouseErrorBoundary>
  );
}
