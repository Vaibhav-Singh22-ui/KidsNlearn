"use client";

import { useEffect, useMemo } from "react";
import { Shape, ShapeGeometry } from "three";

/**
 * Soft organic kidney-shaped garden earth clearing (NOT a rigid circle or square slab!)
 * plus softly curved grassy rim so the Color Garden looks naturally planted into the meadow.
 */
export function OrganicGardenGround3D() {
  const { soilGeo, mossRimGeo } = useMemo(() => {
    const buildBlob = (scaleX: number, scaleY: number) => {
      const s = new Shape();
      const pts: [number, number][] = [
        [-1.08, 0.28],
        [-0.96, 0.92],
        [-0.18, 1.12],
        [0.62, 0.98],
        [1.14, 0.42],
        [1.06, -0.38],
        [0.54, -0.96],
        [-0.36, -0.94],
        [-1.02, -0.44],
      ];
      const mapped = pts.map(([x, y]) => [x * scaleX, y * scaleY] as const);
      s.moveTo(mapped[0][0], mapped[0][1]);
      for (let i = 0; i < mapped.length; i++) {
        const curr = mapped[i];
        const next = mapped[(i + 1) % mapped.length];
        const mx = (curr[0] + next[0]) / 2;
        const my = (curr[1] + next[1]) / 2;
        s.quadraticCurveTo(curr[0], curr[1], mx, my);
      }
      s.closePath();
      const geo = new ShapeGeometry(s, 14);
      geo.rotateX(-Math.PI / 2);
      return geo;
    };

    return {
      soilGeo: buildBlob(0.96, 0.92),
      mossRimGeo: buildBlob(1.16, 1.1),
    };
  }, []);

  useEffect(() => {
    return () => {
      soilGeo.dispose();
      mossRimGeo.dispose();
    };
  }, [soilGeo, mossRimGeo]);

  return (
    <group>
      {/* Soft mossy meadow transition skirt beneath the garden */}
      <mesh
        geometry={mossRimGeo}
        position={[0, 0.022, 0]}
        receiveShadow={false}
      >
        <meshStandardMaterial
          color="#7eb362"
          roughness={0.96}
          polygonOffset
          polygonOffsetFactor={-1}
          polygonOffsetUnits={-1}
        />
      </mesh>
      {/* Warm sandy-loam cultivated garden clearing */}
      <mesh geometry={soilGeo} position={[0, 0.032, 0]}>
        <meshStandardMaterial
          color="#d7c29c"
          roughness={0.94}
          polygonOffset
          polygonOffsetFactor={-2}
          polygonOffsetUnits={-2}
        />
      </mesh>
    </group>
  );
}
