"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import type { WorldRendererProps } from "@/features/world/WorldRenderer";
import { IslandCameraRig } from "./IslandCameraRig";
import { IslandTerrain } from "../environment/IslandTerrain";
import { IslandProps } from "../environment/IslandProps";
import { IslandLandmarks } from "../environment/IslandLandmarks";
import { FoxMascot3D } from "../characters/FoxMascot3D";

type IslandSceneCanvasProps = WorldRendererProps & {
  resetSignal?: number;
};

/**
 * Client-only R3F Canvas hosting the sculpted low-poly Starter Island.
 * Uses only 2 lights, instanced vegetation, and capped DPR [1, 1.5] for modest devices.
 */
export default function IslandSceneCanvas({
  locations,
  objects,
  characterState,
  handlers,
  resetSignal = 0,
}: IslandSceneCanvasProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    const id = window.setTimeout(update, 0);
    mq.addEventListener?.("change", update);
    return () => {
      window.clearTimeout(id);
      mq.removeEventListener?.("change", update);
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [1.8, 10.6, 14.5], fov: 39, near: 0.5, far: 120 }}
      gl={{ antialias: true, powerPreference: "default" }}
      style={{ width: "100%", height: "100%", touchAction: "none" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }}
    >
      {/* Warm sunlit sky & horizon mist (distances synced dynamically to camera) */}
      <color attach="background" args={["#c7e9fa"]} />
      <fog attach="fog" args={["#d9f0fa", 24, 46]} />

      {/* Warm balanced 2-light setup (no heavy real-time shadow maps) */}
      <hemisphereLight args={["#fff8ec", "#7db874", 1.38]} />
      <directionalLight position={[9, 15, 8]} intensity={1.2} color="#fff1d2" />

      <IslandTerrain reducedMotion={reducedMotion} />
      <IslandProps />
      <IslandLandmarks
        locations={locations}
        objects={objects}
        selectedLocationId={handlers.selectedLocationId}
        discoveredObjectIds={handlers.discoveredObjectIds}
        reducedMotion={reducedMotion}
        onSelectLocation={handlers.onSelectLocation}
        onInteractObject={handlers.onInteractObject}
      />
      <FoxMascot3D
        characterState={characterState}
        targetLocationId={handlers.selectedLocationId}
        reducedMotion={reducedMotion}
        onGreet={handlers.onGreetMascot}
      />

      <IslandCameraRig
        reducedMotion={reducedMotion}
        resetSignal={resetSignal}
      />
    </Canvas>
  );
}
