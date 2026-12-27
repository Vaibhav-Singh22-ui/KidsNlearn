"use client";

import { Component, Suspense, type ReactNode } from "react";
import { useGLTF } from "@react-three/drei";
import {
  STARTER_ISLAND_VEGETATION,
  VEGETATION_MODEL_PATHS,
  type VegetationModelId,
} from "@/data/worldVegetation3d";
import { InstancedGltfProp } from "./InstancedGltfProp";
import { IslandProps } from "./IslandProps";

const ACTIVE_VEGETATION_IDS: VegetationModelId[] = [
  "common-tree-3",
  "common-tree-5",
  "pine-5",
  "bush-common",
  "bush-common-flowers",
  "grass-short",
  "flower-group",
  "rock-medium-1",
  "rock-medium-2",
  "rock-path-small",
  "pebble-round",
];

// Preload approved vegetation once so instances pop in together with zero waterfall.
for (const id of ACTIVE_VEGETATION_IDS) {
  useGLTF.preload(VEGETATION_MODEL_PATHS[id]);
}

class VegetationErrorBoundary extends Component<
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
 * Storybook GLTF vegetation layer for the Starter Island.
 * Renders all 11 approved Quaternius Stylized Nature MegaKit assets via InstancedMesh.
 * Keeps the original primitive IslandProps intact as a seamless loading/error rollback fallback.
 */
export function StorybookVegetation() {
  const rollback = <IslandProps />;

  return (
    <VegetationErrorBoundary fallback={rollback}>
      <Suspense fallback={rollback}>
        <group name="storybook-vegetation">
          {ACTIVE_VEGETATION_IDS.map((id) => (
            <InstancedGltfProp
              key={id}
              url={VEGETATION_MODEL_PATHS[id]}
              placements={STARTER_ISLAND_VEGETATION[id]}
            />
          ))}
        </group>
      </Suspense>
    </VegetationErrorBoundary>
  );
}
