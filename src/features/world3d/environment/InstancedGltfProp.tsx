"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import {
  CanvasTexture,
  Color,
  DoubleSide,
  FrontSide,
  Mesh,
  MeshStandardMaterial,
  NoColorSpace,
  Object3D,
  SRGBColorSpace,
  type BufferGeometry,
  type InstancedMesh,
  type Material,
  type Texture,
} from "three";
import { getTerrainHeight } from "@/data/worldLayout3d";
import {
  VEGETATION_MATERIAL_RULES,
  type VegetationPlacement,
} from "@/data/worldVegetation3d";

type ExtractedPrimitive = {
  key: string;
  geometry: BufferGeometry;
  material: MeshStandardMaterial;
  allowTint: boolean;
  ownedTexture: Texture | null;
};

/**
 * Remaps the dark red RGB pixels of Leaves_TwistedTree_C.png (used by Bush_Common)
 * into a soft storybook leaf green while preserving the exact alpha silhouette and
 * sRGB color space — without modifying or replacing the downloaded source asset.
 */
function createGreenFoliageTexture(sourceMap: Texture): CanvasTexture | null {
  const img = sourceMap.image as
    | HTMLImageElement
    | HTMLCanvasElement
    | ImageBitmap
    | undefined;
  if (!img || typeof document === "undefined") return null;

  const w = "width" in img ? img.width : 0;
  const h = "height" in img ? img.height : 0;
  if (w <= 0 || h <= 0) return null;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.drawImage(img as CanvasImageSource, 0, 0, w, h);
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] === 0) continue;
    // Remap crimson luminance softly onto warm meadow green (#55a12c range)
    const lum = (data[i] * 0.55 + data[i + 1] * 0.35 + data[i + 2] * 0.1) / 255;
    const shade = 0.72 + lum * 0.5;
    data[i] = Math.min(255, Math.round(92 * shade));
    data[i + 1] = Math.min(255, Math.round(162 * shade));
    data[i + 2] = Math.min(255, Math.round(46 * shade));
  }
  ctx.putImageData(imageData, 0, 0);

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.flipY = sourceMap.flipY;
  tex.wrapS = sourceMap.wrapS;
  tex.wrapT = sourceMap.wrapT;
  tex.needsUpdate = true;
  return tex;
}

function tuneMaterial(raw: Material): {
  material: MeshStandardMaterial;
  allowTint: boolean;
  ownedTexture: Texture | null;
} {
  const source = raw as MeshStandardMaterial;
  const mat = source.clone();
  const rule = VEGETATION_MATERIAL_RULES[mat.name] ?? {};
  let ownedTexture: Texture | null = null;

  // Optional green remap for crimson source texture (Bush_Common)
  if (rule.recolorToGreen && mat.map) {
    const greenTex = createGreenFoliageTexture(mat.map);
    if (greenTex) {
      mat.map = greenTex;
      ownedTexture = greenTex;
    }
  }

  // Preserve exact texture color spaces: sRGB for baseColor, linear for normal/data maps.
  if (mat.map) {
    mat.map.colorSpace = SRGBColorSpace;
  }
  if (mat.normalMap) {
    mat.normalMap.colorSpace = NoColorSpace;
  }

  if (rule.forceOpaque) {
    mat.alphaTest = 0;
    mat.transparent = false;
    mat.depthWrite = true;
  } else if (rule.alphaTest !== undefined) {
    mat.alphaTest = rule.alphaTest;
    mat.transparent = false;
    mat.depthWrite = true;
  }

  if (rule.frontSideOnly) {
    mat.side = FrontSide;
  } else {
    mat.side = DoubleSide;
  }

  if (rule.roughness !== undefined) {
    mat.roughness = rule.roughness;
  }
  if (rule.emissive && rule.emissiveIntensity !== undefined) {
    mat.emissive = new Color(rule.emissive);
    mat.emissiveIntensity = rule.emissiveIntensity;
  }
  mat.metalness = 0;
  mat.needsUpdate = true;

  // Apply optional subtle instance tint only to foliage/canopy materials, never bark.
  const isFoliage =
    mat.name.includes("Leaves") || mat.name.includes("Grass");
  return { material: mat, allowTint: isFoliage, ownedTexture };
}

type InstancedGltfPropProps = {
  url: string;
  placements: VegetationPlacement[];
};

/**
 * Reusable GLTF -> InstancedMesh renderer for static environment props.
 * - Shares cached geometry/textures via drei's useGLTF (zero repeated loading).
 * - Clones only tuned materials so global GLTF cache stays clean, disposing clones on unmount.
 * - Seats each instance precisely on getTerrainHeight(x, z).
 */
export function InstancedGltfProp({
  url,
  placements,
}: InstancedGltfPropProps) {
  const gltf = useGLTF(url);
  const meshRefs = useRef<(InstancedMesh | null)[]>([]);

  const primitives = useMemo<ExtractedPrimitive[]>(() => {
    const out: ExtractedPrimitive[] = [];
    gltf.scene.updateMatrixWorld(true);
    gltf.scene.traverse((obj) => {
      if (!(obj instanceof Mesh)) return;
      const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
      if (!mat) return;
      const tuned = tuneMaterial(mat);
      out.push({
        key: `${obj.uuid}-${mat.name}`,
        geometry: obj.geometry,
        material: tuned.material,
        allowTint: tuned.allowTint,
        ownedTexture: tuned.ownedTexture,
      });
    });
    return out;
  }, [gltf.scene]);

  useEffect(() => {
    return () => {
      for (const prim of primitives) {
        prim.material.dispose();
        prim.ownedTexture?.dispose();
      }
    };
  }, [primitives]);

  useLayoutEffect(() => {
    if (placements.length === 0) return;
    const dummy = new Object3D();
    const color = new Color();

    primitives.forEach((prim, primIdx) => {
      const inst = meshRefs.current[primIdx];
      if (!inst) return;

      const useInstanceTint =
        prim.allowTint && placements.some((p) => Boolean(p.tint));

      placements.forEach((p, i) => {
        const y = getTerrainHeight(p.x, p.z) + (p.offsetY ?? 0);
        dummy.position.set(p.x, y, p.z);
        dummy.rotation.set(0, p.rotationY, 0);
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);

        if (useInstanceTint) {
          inst.setColorAt(i, color.set(p.tint ?? "#ffffff"));
        }
      });

      inst.instanceMatrix.needsUpdate = true;
      if (useInstanceTint && inst.instanceColor) {
        inst.instanceColor.needsUpdate = true;
      }
      inst.computeBoundingSphere();
    });
  }, [placements, primitives]);

  if (placements.length === 0 || primitives.length === 0) return null;

  return (
    <group>
      {primitives.map((prim, idx) => (
        <instancedMesh
          key={prim.key}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
          args={[prim.geometry, prim.material, placements.length]}
          frustumCulled={false}
        />
      ))}
    </group>
  );
}
