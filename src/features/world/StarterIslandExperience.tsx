"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { WORLD_LOCATIONS } from "@/data/worldLocations";
import { WORLD_OBJECTS } from "@/data/worldObjects";
import {
  INITIAL_SESSION_PROGRESS,
  markObjectDiscovered,
} from "@/domain/progress";
import type {
  CharacterState,
  SessionProgress,
  WorldLocation,
  WorldObject,
} from "@/domain/types";
import { useReadAloud } from "@/hooks/useReadAloud";
import { MascotGuide } from "@/components/ui/MascotGuide";
import { ListenButton } from "@/components/ui/ListenButton";
import { StarterIsland3D } from "@/features/world3d/components/StarterIsland3D";
import { StarterIsland2D } from "./StarterIsland2D";
import { LocationDetailPanel } from "./LocationDetailPanel";

const LOCATION_BTN_CLASSES: Record<WorldLocation["accent"], string> = {
  orange: "btn-tactile-orange",
  marigold: "btn-tactile-marigold",
  sky: "btn-tactile-sky",
  meadow: "btn-tactile-sky",
  muted: "btn-tactile-cream opacity-80",
};

/**
 * Layer C: Renderer-agnostic Starter Island interaction controller.
 * Selecting ANY location (in 3D or 2D) highlights it, walks the fox to a safe nearby
 * spot, and opens the illustrated LocationDetailPanel with a clear launch action.
 */
export function StarterIslandExperience() {
  const locale = useLocale();
  const t = useTranslations();
  const {
    isSupported,
    isMuted,
    isSpeaking,
    toggleMute,
    speak,
    playChime,
    stop,
  } = useReadAloud(locale);

  const [viewMode, setViewMode] = useState<"3d" | "2d">("3d");
  const [progress, setProgress] = useState<SessionProgress>(
    INITIAL_SESSION_PROGRESS
  );
  const [selectedLocationId, setSelectedLocationId] = useState<
    WorldLocation["id"] | null
  >(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [activeDiscovery, setActiveDiscovery] = useState<WorldObject | null>(
    null
  );
  const [mascotMood, setMascotMood] = useState<CharacterState>("idle");
  const [bubbleTextKey, setBubbleTextKey] = useState<string>(
    "world.mascotBubble"
  );

  const selectedLocation =
    WORLD_LOCATIONS.find((l) => l.id === selectedLocationId) ?? null;

  function handleSelectLocation(location: WorldLocation) {
    setSelectedLocationId(location.id);
    setPanelOpen(true);
    setActiveDiscovery(null);

    if (location.available) {
      setMascotMood("happy");
      setBubbleTextKey(location.shortHintKey);
      playChime("success");
      speak(t(location.titleKey));
      return;
    }

    setMascotMood("encouraging");
    setBubbleTextKey("world.comingSoonBubble");
    playChime("gentle");
    speak(t("world.comingSoonBubble"));
  }

  function handleClosePanel() {
    setPanelOpen(false);
    setMascotMood("idle");
  }

  function handleInteractObject(obj: WorldObject) {
    setSelectedLocationId(obj.locationId);
    setPanelOpen(false);
    setActiveDiscovery(obj);
    setMascotMood("happy");
    setBubbleTextKey(obj.factKey);
    setProgress((prev) => markObjectDiscovered(prev, obj.id));
    playChime("success");
    speak(t(obj.voiceKey));
  }

  function handleGreetMascot() {
    setActiveDiscovery(null);
    setMascotMood("celebrating");
    setBubbleTextKey("world.mascotGreetingReply");
    playChime("success");
    speak(t("world.mascotGreetingReply"));
  }

  const bubbleText = t(bubbleTextKey);
  const discoveredCount = progress.discoveredObjectIds.length;
  const rendererProps = {
    locations: WORLD_LOCATIONS,
    objects: WORLD_OBJECTS,
    characterState: isSpeaking ? ("speaking" as const) : mascotMood,
    handlers: {
      onSelectLocation: handleSelectLocation,
      onInteractObject: handleInteractObject,
      onGreetMascot: handleGreetMascot,
      selectedLocationId,
      discoveredObjectIds: progress.discoveredObjectIds,
    },
  };

  const detailPanel = panelOpen ? (
    <LocationDetailPanel
      location={selectedLocation}
      onClose={handleClosePanel}
      onNavigate={() => stop()}
    />
  ) : null;

  return (
    <div className="flex flex-col gap-5">
      {/* Clean 3D / 2D view switcher */}
      <div className="flex flex-wrap items-center justify-end gap-2">
        <div
          role="group"
          aria-label={t("world3d.modeLabel")}
          className="inline-flex items-center gap-1 rounded-xl border border-border-warm bg-surface p-1"
        >
          <button
            type="button"
            aria-pressed={viewMode === "3d"}
            onClick={() => setViewMode("3d")}
            className={`min-h-10 rounded-lg px-3.5 font-display text-xs font-bold transition-colors sm:text-sm ${
              viewMode === "3d"
                ? "bg-adventure text-white"
                : "text-ink-muted hover:bg-surface-sun hover:text-ink"
            }`}
          >
            {t("world3d.view3d")}
          </button>
          <button
            type="button"
            aria-pressed={viewMode === "2d"}
            onClick={() => setViewMode("2d")}
            className={`min-h-10 rounded-lg px-3.5 font-display text-xs font-bold transition-colors sm:text-sm ${
              viewMode === "2d"
                ? "bg-sky text-white"
                : "text-ink-muted hover:bg-surface-sun hover:text-ink"
            }`}
          >
            {t("world3d.view2d")}
          </button>
        </div>
      </div>

      {/* 3D Starter Island (with automatic WebGL fallback & mobile fullscreen) or 2D Map */}
      {viewMode === "3d" ? (
        <StarterIsland3D
          {...rendererProps}
          onSwitchTo2D={() => setViewMode("2d")}
          overlayPanel={
            panelOpen ? (
              <LocationDetailPanel
                location={selectedLocation}
                onClose={handleClosePanel}
                onNavigate={() => stop()}
                floating
              />
            ) : null
          }
        />
      ) : (
        <StarterIsland2D {...rendererProps} />
      )}

      {/* Illustrated Location Information Panel (shown cleanly beneath viewport when not fullscreen) */}
      {detailPanel}

      {/* Interactive mascot guide bar */}
      <div className="flex flex-col items-center gap-4 rounded-3xl border-2 border-border-warm bg-surface-sun p-4 sm:flex-row sm:p-5">
        <button
          type="button"
          onClick={handleGreetMascot}
          aria-label={t("world.tapMascotAria")}
          className="shrink-0 rounded-full focus-visible:outline-offset-4"
        >
          <MascotGuide
            mood={isSpeaking ? "speaking" : mascotMood}
            alt={t("world.mascotAlt")}
            size="sm"
          />
        </button>

        <div className="flex flex-1 flex-col items-center gap-2 text-center sm:items-start sm:text-left">
          <p
            role="status"
            aria-live="polite"
            className="font-display text-lg font-extrabold text-ink sm:text-xl"
          >
            {bubbleText}
          </p>
          <ListenButton
            isSupported={isSupported}
            isMuted={isMuted}
            isSpeaking={isSpeaking}
            label={t("common.listen")}
            onListen={() => speak(bubbleText)}
            onStop={stop}
            onToggleMute={toggleMute}
            hideUnsupportedNote
          />
        </div>
      </div>

      {/* Quick accessible destination cards */}
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {WORLD_LOCATIONS.filter((loc) => loc.available).map((loc) => (
          <Link
            key={loc.id}
            href={loc.route ?? "/world"}
            className={`flex min-h-22 flex-col justify-between gap-2 rounded-3xl px-5 py-4 ${
              LOCATION_BTN_CLASSES[loc.accent]
            }`}
          >
            <span className="font-display text-xs font-bold opacity-85">
              {t(loc.badgeKey)}
            </span>
            <span className="flex items-center justify-between gap-2">
              <span className="font-display text-xl font-extrabold leading-tight">
                {t(loc.titleKey)}
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </span>
          </Link>
        ))}
      </div>

      {/* Playful discovery bar */}
      <section
        aria-label={t("discoveries.sectionTitle")}
        className="rounded-3xl border-2 border-border-warm bg-surface p-4 sm:p-5"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-extrabold text-ink">
            {t("discoveries.sectionTitle")}
          </h2>
          <span className="rounded-full bg-surface-sun px-3 py-1 font-display text-xs font-bold text-marigold-deep">
            {t("discoveries.foundCount", {
              found: discoveredCount,
              total: WORLD_OBJECTS.length,
            })}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {WORLD_OBJECTS.map((obj) => {
            const found = progress.discoveredObjectIds.includes(obj.id);
            const active = activeDiscovery?.id === obj.id;
            return (
              <button
                key={obj.id}
                type="button"
                onClick={() => handleInteractObject(obj)}
                aria-pressed={active}
                className={`flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 px-3 py-2 font-display text-sm font-bold transition-colors ${
                  found
                    ? "border-meadow/40 bg-meadow-soft text-meadow-lip"
                    : "border-border-warm bg-cream text-ink hover:bg-surface-sun"
                }`}
              >
                <span>{t(obj.titleKey)}</span>
              </button>
            );
          })}
        </div>

        {activeDiscovery ? (
          <p className="animate-soft-pop mt-3 rounded-2xl bg-surface-sky px-4 py-2.5 font-display text-base font-bold text-ink">
            {t(activeDiscovery.factKey)}
          </p>
        ) : null}
      </section>

      {/* Quiet future landmark chip opening the Coming Soon info panel */}
      <div className="flex flex-wrap items-center gap-2">
        {WORLD_LOCATIONS.filter((loc) => !loc.available).map((loc) => (
          <button
            key={loc.id}
            type="button"
            onClick={() => handleSelectLocation(loc)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-dashed border-border-warm bg-cream-deep/60 px-4 py-1.5 font-display text-sm font-bold text-ink-muted hover:bg-surface-sun"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <span>{t(loc.titleKey)}</span>
            <span className="text-xs font-semibold opacity-80">
              · {t("common.comingSoon")}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
