"use client";

import { useEffect, useRef, type ComponentRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Fog, PerspectiveCamera, TOUCH, Vector3 } from "three";
import {
  computeIslandCameraFraming,
  type CameraFramingResult,
} from "../interactions/cameraFraming";

type IslandCameraRigProps = {
  reducedMotion: boolean;
  resetSignal: number;
};

function applyControlsLimits(
  controls: ComponentRef<typeof OrbitControls>,
  framing: CameraFramingResult
) {
  controls.minDistance = framing.minDistance;
  controls.maxDistance = framing.maxDistance;
  controls.minPolarAngle = framing.minPolarAngle;
  controls.maxPolarAngle = framing.maxPolarAngle;
}

function applyFogForDistance(scene: { fog: unknown }, distance: number) {
  if (!(scene.fog instanceof Fog)) return;
  scene.fog.near = Math.max(12, distance + 6.5);
  scene.fog.far = distance + 28;
}

/**
 * Adaptive, gesture-safe exploration camera rig.
 * - Derives optimal distance/FOV/target from actual canvas dimensions and island bounds
 * - Updates cleanly on resize, fullscreen entry/exit, and orientation change
 * - Never fights active touch drag or pinch gestures (queues refit until gesture ends)
 * - Supports smooth Reset Camera / Fit Island transitions via resetSignal
 * - Eliminates the previous inline target-reset jitter bug completely
 */
export function IslandCameraRig({
  reducedMotion,
  resetSignal,
}: IslandCameraRigProps) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { size, gl, get } = useThree();

  const initializedRef = useRef(false);
  const isInteractingRef = useRef(false);
  const pendingFitRef = useRef(false);
  const lastSizeRef = useRef({ width: 0, height: 0 });
  const lastResetSignalRef = useRef(resetSignal);

  const transitionActiveRef = useRef(false);
  const goalPosRef = useRef(new Vector3());
  const goalTargetRef = useRef(new Vector3());
  const goalFovRef = useRef(39);

  const triggerFitRef = useRef<
    (width: number, height: number, immediate: boolean) => void
  >(() => {});

  useEffect(() => {
    triggerFitRef.current = (
      width: number,
      height: number,
      immediate: boolean
    ) => {
      const controls = controlsRef.current;
      if (!controls || width <= 0 || height <= 0) return;

      const activeCamera = get().camera;
      const framing = computeIslandCameraFraming(width, height);
      applyControlsLimits(controls, framing);

      goalPosRef.current.set(...framing.position);
      goalTargetRef.current.set(...framing.target);
      goalFovRef.current = framing.fov;

      if (immediate || reducedMotion) {
        activeCamera.position.copy(goalPosRef.current);
        controls.target.copy(goalTargetRef.current);
        if (
          activeCamera instanceof PerspectiveCamera &&
          activeCamera.fov !== framing.fov
        ) {
          activeCamera.fov = framing.fov;
          activeCamera.updateProjectionMatrix();
        }
        applyFogForDistance(get().scene, framing.distance);
        controls.update();
        transitionActiveRef.current = false;
      } else {
        transitionActiveRef.current = true;
      }
      pendingFitRef.current = false;
    };
  }, [get, reducedMotion]);

  // Track active OrbitControls drag/pinch gestures so framing never interrupts the user.
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    const onStart = () => {
      isInteractingRef.current = true;
      transitionActiveRef.current = false;
    };
    const onEnd = () => {
      isInteractingRef.current = false;
      if (pendingFitRef.current) {
        const w = lastSizeRef.current.width || gl.domElement.clientWidth;
        const h = lastSizeRef.current.height || gl.domElement.clientHeight;
        triggerFitRef.current(w, h, false);
      }
    };

    controls.addEventListener("start", onStart);
    controls.addEventListener("end", onEnd);
    return () => {
      controls.removeEventListener("start", onStart);
      controls.removeEventListener("end", onEnd);
    };
  }, [gl]);

  // Refit whenever R3F's ResizeObserver updates canvas dimensions (resize, fullscreen, rotate).
  useEffect(() => {
    if (size.width <= 0 || size.height <= 0) return;

    const prev = lastSizeRef.current;
    const changed =
      Math.abs(size.width - prev.width) > 1 ||
      Math.abs(size.height - prev.height) > 1;
    if (!changed && initializedRef.current) return;

    lastSizeRef.current = { width: size.width, height: size.height };

    if (!initializedRef.current) {
      initializedRef.current = true;
      triggerFitRef.current(size.width, size.height, true);
      return;
    }

    if (isInteractingRef.current) {
      pendingFitRef.current = true;
      return;
    }

    triggerFitRef.current(size.width, size.height, false);
  }, [size.width, size.height]);

  // Extra safety pass after mobile orientation change finishes animating browser chrome.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    const onOrientationChange = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        const w = gl.domElement.clientWidth || window.innerWidth;
        const h = gl.domElement.clientHeight || window.innerHeight;
        lastSizeRef.current = { width: w, height: h };
        if (isInteractingRef.current) {
          pendingFitRef.current = true;
        } else {
          triggerFitRef.current(w, h, false);
        }
      }, 180);
    };

    window.addEventListener("orientationchange", onOrientationChange);
    return () => {
      window.removeEventListener("orientationchange", onOrientationChange);
      if (timer) clearTimeout(timer);
    };
  }, [gl]);

  // Explicit Reset Camera / Fit Island button trigger (preserves location/fox/discovery state).
  useEffect(() => {
    if (lastResetSignalRef.current === resetSignal) return;
    lastResetSignalRef.current = resetSignal;

    const w = lastSizeRef.current.width || size.width;
    const h = lastSizeRef.current.height || size.height;
    pendingFitRef.current = false;
    isInteractingRef.current = false;
    triggerFitRef.current(w, h, false);
  }, [resetSignal, size.width, size.height]);

  // Smoothly interpolate camera position, target, and FOV during fit/reset transitions,
  // and keep linear fog depth aligned with the active camera distance.
  useFrame((state, rawDelta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    const cam = state.camera;

    if (transitionActiveRef.current) {
      const alpha = 1 - Math.exp(-Math.min(rawDelta, 0.05) * 7.5);
      cam.position.lerp(goalPosRef.current, alpha);
      controls.target.lerp(goalTargetRef.current, alpha);

      let fovDone = true;
      if (cam instanceof PerspectiveCamera) {
        const fovDiff = goalFovRef.current - cam.fov;
        if (Math.abs(fovDiff) > 0.05) {
          cam.fov += fovDiff * alpha;
          cam.updateProjectionMatrix();
          fovDone = false;
        } else if (cam.fov !== goalFovRef.current) {
          cam.fov = goalFovRef.current;
          cam.updateProjectionMatrix();
        }
      }

      const posDone = cam.position.distanceTo(goalPosRef.current) < 0.05;
      const tgtDone = controls.target.distanceTo(goalTargetRef.current) < 0.03;

      if (posDone && tgtDone && fovDone) {
        cam.position.copy(goalPosRef.current);
        controls.target.copy(goalTargetRef.current);
        transitionActiveRef.current = false;
      }

      controls.update();
    }

    applyFogForDistance(state.scene, cam.position.distanceTo(controls.target));
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping={!reducedMotion}
      dampingFactor={0.06}
      enablePan={false}
      enableZoom
      enableRotate
      rotateSpeed={0.5}
      zoomSpeed={0.55}
      touches={{
        ONE: TOUCH.ROTATE,
        TWO: TOUCH.DOLLY_ROTATE,
      }}
    />
  );
}
