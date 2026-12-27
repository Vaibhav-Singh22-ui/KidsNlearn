"use client";

import { useEffect, useMemo } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  ExtrudeGeometry,
  Shape,
} from "three";

type Station = {
  z: number;
  halfBeam: number;
  keelY: number;
  gunwaleY: number;
  bilgeFactor: number;
};

// Lofted hull profile from pointed lifted bow (+Z) through wide midship to tapered stern (-Z).
// Boat group origin sits at WORLD_OBJECT_POSITIONS_3D.sailboat = [5.95, WATER_LEVEL + 0.04, 3.55],
// so the lagoon waterline plane sits cleanly at local Y = -0.04.
const HULL_STATIONS: Station[] = [
  { z: -0.66, halfBeam: 0.18, keelY: -0.1, gunwaleY: 0.21, bilgeFactor: 0.68 },
  { z: -0.5, halfBeam: 0.275, keelY: -0.13, gunwaleY: 0.18, bilgeFactor: 0.78 },
  { z: -0.26, halfBeam: 0.345, keelY: -0.15, gunwaleY: 0.16, bilgeFactor: 0.85 },
  { z: 0.0, halfBeam: 0.365, keelY: -0.155, gunwaleY: 0.155, bilgeFactor: 0.86 },
  { z: 0.26, halfBeam: 0.315, keelY: -0.15, gunwaleY: 0.175, bilgeFactor: 0.82 },
  { z: 0.5, halfBeam: 0.195, keelY: -0.125, gunwaleY: 0.215, bilgeFactor: 0.72 },
  { z: 0.66, halfBeam: 0.08, keelY: -0.08, gunwaleY: 0.255, bilgeFactor: 0.58 },
  { z: 0.74, halfBeam: 0.008, keelY: -0.02, gunwaleY: 0.285, bilgeFactor: 0.4 },
];

function buildHullGeometry(
  inset = 0,
  yShift = 0,
  reverseWinding = false,
  paintOuter = false
): BufferGeometry {
  const ringPts = 9;
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  const colorKeel = new Color("#754222");
  const colorStripe = new Color("#fb4616");
  const colorWood = new Color("#b8703b");
  const colorInner = new Color("#c98d54");

  for (let s = 0; s < HULL_STATIONS.length; s++) {
    const st = HULL_STATIONS[s];
    const hb = Math.max(0.004, st.halfBeam - inset);
    const kY = st.keelY + inset * 0.45 + yShift;
    const gY = st.gunwaleY + yShift;

    for (let r = 0; r < ringPts; r++) {
      const u = (r / (ringPts - 1)) * 2 - 1; // -1 (port) .. 0 (keel) .. +1 (starboard)
      const au = Math.abs(u);
      const x = Math.sign(u) * hb * Math.pow(au, st.bilgeFactor * 0.82);
      const y = kY + (gY - kY) * Math.pow(au, 2.15);
      positions.push(x, y, st.z);

      if (paintOuter) {
        const c =
          y < -0.03 ? colorKeel : y < 0.015 ? colorStripe : colorWood;
        colors.push(c.r, c.g, c.b);
      } else {
        colors.push(colorInner.r, colorInner.g, colorInner.b);
      }
    }
  }

  for (let s = 0; s < HULL_STATIONS.length - 1; s++) {
    for (let r = 0; r < ringPts - 1; r++) {
      const a = s * ringPts + r;
      const b = a + 1;
      const c = a + ringPts;
      const d = c + 1;
      if (reverseWinding) {
        indices.push(a, c, b, b, c, d);
      } else {
        indices.push(a, b, c, b, d, c);
      }
    }
  }

  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
  geo.setAttribute("color", new BufferAttribute(new Float32Array(colors), 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Curved cream upper rub-rail/gunwale following the exact sheer line from
 * raised bow (+Z) down midship and back up to the tapered stern (-Z).
 */
function buildCurvedGunwaleGeometry(): BufferGeometry {
  const positions: number[] = [];
  const indices: number[] = [];
  const thicknessX = 0.044;
  const heightY = 0.032;

  function addRailSide(sign: -1 | 1) {
    const base = positions.length / 3;
    for (let i = 0; i < HULL_STATIONS.length; i++) {
      const st = HULL_STATIONS[i];
      const ox = sign * (st.halfBeam + 0.012);
      const ix = sign * Math.max(0.002, st.halfBeam - thicknessX);
      const top = st.gunwaleY + heightY;
      const bot = st.gunwaleY - 0.01;
      positions.push(ox, top, st.z, ix, top, st.z, ix, bot, st.z, ox, bot, st.z);
    }
    for (let i = 0; i < HULL_STATIONS.length - 1; i++) {
      const a = base + i * 4;
      const b = base + (i + 1) * 4;
      for (let k = 0; k < 4; k++) {
        const kn = (k + 1) % 4;
        if (sign === 1) {
          indices.push(a + k, b + k, a + kn, a + kn, b + k, b + kn);
        } else {
          indices.push(a + k, a + kn, b + k, a + kn, b + kn, b + k);
        }
      }
    }
  }

  addRailSide(1);
  addRailSide(-1);

  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildTransomGeometry(): BufferGeometry {
  const st = HULL_STATIONS[0];
  const shape = new Shape();
  shape.moveTo(-st.halfBeam, st.gunwaleY + 0.025);
  shape.quadraticCurveTo(-st.halfBeam * 0.85, st.keelY, 0, st.keelY);
  shape.quadraticCurveTo(st.halfBeam * 0.85, st.keelY, st.halfBeam, st.gunwaleY + 0.025);
  shape.closePath();
  const geo = new ExtrudeGeometry(shape, { depth: 0.045, bevelEnabled: false });
  geo.translate(0, 0, st.z - 0.022);
  geo.computeVertexNormals();
  return geo;
}

function buildDeckGeometry(): BufferGeometry {
  // Using -z in Shape so rotateX(-PI/2) maps (x, -z, depth) -> (x, +depth, +z) with outward normals
  const shape = new Shape();
  const inset = 0.045;
  const s0 = HULL_STATIONS[0];
  shape.moveTo(-(s0.halfBeam - inset), -(s0.z + 0.02));
  for (let i = 1; i < HULL_STATIONS.length - 1; i++) {
    shape.lineTo(-Math.max(0.01, HULL_STATIONS[i].halfBeam - inset), -HULL_STATIONS[i].z);
  }
  for (let i = HULL_STATIONS.length - 2; i >= 0; i--) {
    shape.lineTo(Math.max(0.01, HULL_STATIONS[i].halfBeam - inset), -HULL_STATIONS[i].z);
  }
  shape.closePath();

  const geo = new ExtrudeGeometry(shape, { depth: 0.032, bevelEnabled: false });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0.04, 0);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Gently billowing curved triangular sail (mainsail, jib, or small pennant)
 * with optional vertex-colored brand accent stripe curving seamlessly with the cloth.
 */
function buildBillowedSailGeometry(
  luffBottom: [number, number, number],
  luffTop: [number, number, number],
  clew: [number, number, number],
  bellyX: number,
  roachZ = 0,
  stripeColorHex?: string,
  baseColorHex = "#fff6e3"
): BufferGeometry {
  const rows = 8;
  const cols = 5;
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  const baseColor = new Color(baseColorHex);
  const stripeColor = stripeColorHex ? new Color(stripeColorHex) : baseColor;

  for (let r = 0; r <= rows; r++) {
    const v = r / rows; // 0 = foot, 1 = head
    const lx = luffBottom[0] + (luffTop[0] - luffBottom[0]) * v;
    const ly = luffBottom[1] + (luffTop[1] - luffBottom[1]) * v;
    const lz = luffBottom[2] + (luffTop[2] - luffBottom[2]) * v;

    const rx = clew[0] + (luffTop[0] - clew[0]) * v;
    const ry = clew[1] + (luffTop[1] - clew[1]) * v;
    const rz =
      clew[2] + (luffTop[2] - clew[2]) * v + Math.sin(v * Math.PI) * roachZ;

    const isStripe = stripeColorHex && v >= 0.06 && v <= 0.2;
    const c = isStripe ? stripeColor : baseColor;

    for (let col = 0; col <= cols; col++) {
      const u = col / cols; // 0 = luff, 1 = leech
      const billow = Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * bellyX;
      const footLift = Math.sin(u * Math.PI) * (1 - v) * 0.025;
      positions.push(
        lx + (rx - lx) * u + billow,
        ly + (ry - ly) * u + footLift,
        lz + (rz - lz) * u
      );
      colors.push(c.r, c.g, c.b);
    }
  }

  const stride = cols + 1;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const a = r * stride + col;
      const b = a + 1;
      const cc = a + stride;
      const d = cc + 1;
      indices.push(a, b, cc, b, d, cc);
    }
  }

  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
  geo.setAttribute("color", new BufferAttribute(new Float32Array(colors), 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Handcrafted storybook wooden sloop sailboat.
 * - Single lofted curved hull (tapered lifted bow, wide midship, narrow transom stern)
 * - Vertex-painted keel, warm orange waterline stripe & honey-oak hull sides (zero Z-fighting)
 * - Curved cream upper gunwale rim following the sheer line, recessed oak deck & rowing benches
 * - Tapered mast anchored in deck partner block, horizontal boom, billowed triangular mainsail
 *   with curved orange stripe, forward bow jib, bowsprit & tiny masthead pennant.
 * - Lives inside a single animated parent group so bobbing moves the whole boat coherently.
 */
export function StorybookSailboat3D() {
  const geometries = useMemo(() => {
    const outerHull = buildHullGeometry(0, 0, false, true);
    const innerHull = buildHullGeometry(0.036, 0.008, true, false);
    const gunwale = buildCurvedGunwaleGeometry();
    const transom = buildTransomGeometry();
    const deck = buildDeckGeometry();
    const mainSail = buildBillowedSailGeometry(
      [0, 0.3, 0.06],
      [0, 1.32, 0.08],
      [0, 0.32, -0.58],
      0.135,
      -0.06,
      "#fb4616",
      "#fff6e3"
    );
    const jibSail = buildBillowedSailGeometry(
      [0, 0.28, 0.68],
      [0, 1.18, 0.1],
      [0, 0.37, 0.16],
      0.085,
      0.0,
      undefined,
      "#fff1d6"
    );
    const pennant = buildBillowedSailGeometry(
      [0, 1.34, 0.08],
      [0, 1.42, 0.08],
      [0, 1.38, -0.13],
      0.02,
      0,
      undefined,
      "#fb4616"
    );
    return { outerHull, innerHull, gunwale, transom, deck, mainSail, jibSail, pennant };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  return (
    <group>
      {/* Lofted wooden outer hull with painted keel & warm orange waterline boot stripe */}
      <mesh geometry={geometries.outerHull}>
        <meshStandardMaterial vertexColors roughness={0.78} side={DoubleSide} />
      </mesh>
      {/* Hollow inner hull lining */}
      <mesh geometry={geometries.innerHull}>
        <meshStandardMaterial vertexColors roughness={0.88} side={DoubleSide} />
      </mesh>
      {/* Tapered transom stern closing the hull cleanly */}
      <mesh geometry={geometries.transom}>
        <meshStandardMaterial color="#96562b" roughness={0.82} />
      </mesh>
      {/* Curved cream gunwale rim tracing the lifted bow & stern sheer line */}
      <mesh geometry={geometries.gunwale}>
        <meshStandardMaterial color="#f5e6cb" roughness={0.76} side={DoubleSide} />
      </mesh>
      {/* Recessed honey-oak cockpit deck */}
      <mesh geometry={geometries.deck}>
        <meshStandardMaterial color="#d49a60" roughness={0.86} />
      </mesh>

      {/* Two cozy wooden rowing benches (thwarts) */}
      <mesh position={[0, 0.115, -0.22]}>
        <boxGeometry args={[0.58, 0.032, 0.16]} />
        <meshStandardMaterial color="#b5743e" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.115, -0.5]}>
        <boxGeometry args={[0.42, 0.032, 0.14]} />
        <meshStandardMaterial color="#b5743e" roughness={0.85} />
      </mesh>
      {/* Mast step / partner block anchoring mast visibly to deck */}
      <mesh position={[0, 0.095, 0.08]}>
        <cylinderGeometry args={[0.075, 0.095, 0.09, 8]} />
        <meshStandardMaterial color="#784624" roughness={0.9} />
      </mesh>

      {/* Tapered wooden mast with rounded golden finial */}
      <mesh position={[0, 0.72, 0.08]}>
        <cylinderGeometry args={[0.025, 0.04, 1.32, 8]} />
        <meshStandardMaterial color="#6e4122" roughness={0.88} />
      </mesh>
      <mesh position={[0, 1.41, 0.08]}>
        <sphereGeometry args={[0.032, 8, 8]} />
        <meshStandardMaterial color="#f5a623" roughness={0.5} />
      </mesh>

      {/* Horizontal wooden boom anchored to mast */}
      <mesh position={[0, 0.3, -0.25]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.022, 0.024, 0.68, 7]} />
        <meshStandardMaterial color="#6e4122" roughness={0.88} />
      </mesh>

      {/* Billowed triangular cream mainsail with curved terracotta stripe */}
      <mesh geometry={geometries.mainSail}>
        <meshStandardMaterial vertexColors roughness={0.78} side={DoubleSide} />
      </mesh>
      {/* Forward triangular bow jib sail */}
      <mesh geometry={geometries.jibSail}>
        <meshStandardMaterial vertexColors roughness={0.8} side={DoubleSide} />
      </mesh>
      {/* Small masthead triangular pennant accent */}
      <mesh geometry={geometries.pennant}>
        <meshStandardMaterial vertexColors roughness={0.65} side={DoubleSide} />
      </mesh>

      {/* Slender wooden bowsprit reinforcing the pointed bow silhouette */}
      <mesh position={[0, 0.29, 0.77]} rotation={[Math.PI / 2 - 0.18, 0, 0]}>
        <cylinderGeometry args={[0.015, 0.024, 0.22, 6]} />
        <meshStandardMaterial color="#7a4926" roughness={0.88} />
      </mesh>
    </group>
  );
}
