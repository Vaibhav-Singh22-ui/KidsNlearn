"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import type { WorldRendererProps } from "@/features/world/WorldRenderer";
import { StarterIsland2D } from "@/features/world/StarterIsland2D";
import { useWebGLSupport } from "../interactions/useWebGLSupport";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

function Island3DLoading() {
  const t = useTranslations("world3d");
  return (
    <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-4xl border-4 border-surface bg-surface-sky p-6 text-center shadow-[0_8px_0_#f1dec3]">
      <div
        aria-hidden="true"
        className="h-12 w-12 animate-spin rounded-full border-4 border-white border-t-adventure"
      />
      <p className="font-display text-lg font-bold text-ink">{t("loading")}</p>
    </div>
  );
}

const IslandSceneCanvas = dynamic(() => import("./IslandSceneCanvas"), {
  ssr: false,
  loading: () => <Island3DLoading />,
});

type StarterIsland3DProps = WorldRendererProps & {
  onSwitchTo2D?: () => void;
  overlayPanel?: ReactNode;
};

/**
 * Safe client-only 3D renderer wrapper with:
 * - Graceful WebGL detection & automatic 2D map fallback
 * - Optional mobile-friendly Fullscreen API + CSS pseudo-fullscreen fallback
 * - Safe-area insets & scroll lock while in fullscreen
 * - Accessible toolbar keeping 2D/3D switch & Exit fullscreen reachable
 */
export function StarterIsland3D({
  onSwitchTo2D,
  overlayPanel,
  ...props
}: StarterIsland3DProps) {
  const webglSupported = useWebGLSupport();
  const t = useTranslations("world3d");
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPseudoFullscreen, setIsPseudoFullscreen] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  const activeFullscreen = isFullscreen || isPseudoFullscreen;

  // Sync native fullscreen exit (e.g., browser back / Escape key)
  useEffect(() => {
    function handleFsChange() {
      const fsEl =
        document.fullscreenElement ||
        (document as unknown as { webkitFullscreenElement?: Element })
          .webkitFullscreenElement;
      const inFs = Boolean(fsEl && fsEl === containerRef.current);
      setIsFullscreen(inFs);
      if (!inFs) setIsPseudoFullscreen(false);
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isPseudoFullscreen) {
        setIsPseudoFullscreen(false);
      }
    }

    document.addEventListener("fullscreenchange", handleFsChange);
    document.addEventListener("webkitfullscreenchange", handleFsChange);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("fullscreenchange", handleFsChange);
      document.removeEventListener("webkitfullscreenchange", handleFsChange);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPseudoFullscreen]);

  // Lock page scrolling only while exploring in fullscreen mode
  useEffect(() => {
    if (!activeFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeFullscreen]);

  const toggleFullscreen = useCallback(async () => {
    const el = containerRef.current;
    if (!el) return;

    if (activeFullscreen) {
      if (document.fullscreenElement) {
        try {
          await document.exitFullscreen();
        } catch {
          // Ignore exit errors
        }
      }
      setIsFullscreen(false);
      setIsPseudoFullscreen(false);
      return;
    }

    const request =
      el.requestFullscreen ||
      (el as unknown as { webkitRequestFullscreen?: () => Promise<void> })
        .webkitRequestFullscreen;

    if (typeof request === "function") {
      try {
        await request.call(el);
        return;
      } catch {
        // Fall through to CSS pseudo-fullscreen (e.g., iOS Safari restriction)
      }
    }
    setIsPseudoFullscreen(true);
  }, [activeFullscreen]);

  const fallback2D = <StarterIsland2D {...props} />;

  if (webglSupported === null) {
    return <Island3DLoading />;
  }

  if (!webglSupported) {
    return (
      <div className="flex flex-col gap-2">
        {fallback2D}
        <p className="text-center text-xs font-medium text-ink-muted">
          {t("fallbackNotice")}
        </p>
      </div>
    );
  }

  return (
    <WebGLErrorBoundary fallback={fallback2D}>
      <div
        ref={containerRef}
        className={`relative overflow-hidden bg-surface-sky ${
          isPseudoFullscreen
            ? "fixed inset-0 z-50 flex h-screen w-screen flex-col supports-[height:100dvh]:h-dvh"
            : activeFullscreen
              ? "flex h-screen w-screen flex-col supports-[height:100dvh]:h-dvh"
              : "rounded-4xl border-4 border-surface shadow-[0_8px_0_#f1dec3]"
        }`}
      >
        {/* Top corner controls — compact, non-intrusive, safe-area aware */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-2 p-2.5 sm:p-3 ${
            activeFullscreen
              ? "pt-[max(0.75rem,env(safe-area-inset-top))] pr-[max(0.75rem,env(safe-area-inset-right))] pl-[max(0.75rem,env(safe-area-inset-left))]"
              : ""
          }`}
        >
          <div className="flex items-center gap-2">
            {activeFullscreen && onSwitchTo2D ? (
              <button
                type="button"
                onClick={() => {
                  if (activeFullscreen) void toggleFullscreen();
                  onSwitchTo2D();
                }}
                className="pointer-events-auto inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-border-sky bg-white/92 px-3.5 font-display text-xs font-bold text-ink shadow-sm transition-colors hover:bg-white sm:text-sm"
              >
                {t("view2d")}
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => setResetSignal((prev) => prev + 1)}
              aria-label={t("resetCameraAria")}
              title={t("resetCamera")}
              className="pointer-events-auto inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border border-border-sky bg-white/92 px-3 font-display text-xs font-bold text-ink shadow-sm transition-colors hover:bg-white sm:text-sm"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
              <span className="hidden sm:inline">{t("resetCamera")}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            aria-label={
              activeFullscreen ? t("exitFullscreen") : t("enterFullscreen")
            }
            aria-pressed={activeFullscreen}
            title={
              activeFullscreen ? t("exitFullscreen") : t("enterFullscreen")
            }
            className="pointer-events-auto inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border border-border-sky bg-white/92 px-3 font-display text-xs font-bold text-ink shadow-sm transition-colors hover:bg-white sm:text-sm"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {activeFullscreen ? (
                <path d="M9 3v6H3M21 9h-6V3M3 15h6v6M15 21v-6h6" />
              ) : (
                <path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6" />
              )}
            </svg>
            <span className="hidden sm:inline">
              {activeFullscreen ? t("exitFullscreen") : t("enterFullscreen")}
            </span>
          </button>
        </div>

        {/* 3D Canvas viewport */}
        <div
          className={`relative w-full ${
            activeFullscreen
              ? "min-h-0 flex-1"
              : "aspect-4/3 sm:aspect-video"
          }`}
          aria-label={t("canvasAria")}
          role="region"
        >
          <IslandSceneCanvas {...props} resetSignal={resetSignal} />

          {/* Floating location detail panel inside fullscreen mode */}
          {activeFullscreen && overlayPanel ? (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <div className="pointer-events-auto w-full max-w-xl">
                {overlayPanel}
              </div>
            </div>
          ) : null}
        </div>

        {!activeFullscreen ? (
          <p className="border-t border-border-sky bg-white/90 px-4 py-2 text-center font-display text-xs font-bold text-ink-muted">
            {t("controlsHint")}
          </p>
        ) : null}
      </div>
    </WebGLErrorBoundary>
  );
}
