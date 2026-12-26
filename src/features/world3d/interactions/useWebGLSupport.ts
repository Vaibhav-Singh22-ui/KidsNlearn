"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

/**
 * Hydration-safe WebGL capability check.
 * Returns null on the server so SSR never attempts to create a WebGL context.
 */
export function useWebGLSupport(): boolean | null {
  return useSyncExternalStore(
    emptySubscribe,
    () => detectWebGL(),
    () => null
  );
}
