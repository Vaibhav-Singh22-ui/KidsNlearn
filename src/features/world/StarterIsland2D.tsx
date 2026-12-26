"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  WORLD_LOCATION_ANCHORS_2D,
  WORLD_OBJECT_ANCHORS_2D,
} from "@/data/worldLayout2d";
import type { WorldLocation, WorldObject } from "@/domain/types";
import type { WorldRendererProps } from "./WorldRenderer";

function LocationIcon({ icon }: { icon: WorldLocation["icon"] }) {
  switch (icon) {
    case "play":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" fill="currentColor">
          <polygon points="6 4 20 12 6 20 6 4" />
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5v-13z" />
          <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5v-13z" />
        </svg>
      );
    case "shapes":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="8" cy="15" r="4" />
          <polygon points="16 4 21 12 11 12" />
        </svg>
      );
    case "boat":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4v10M12 4l6 8h-6M4 16h16l-2 4H6l-2-4z" />
        </svg>
      );
    case "lock":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" fill="none" stroke="currentColor" strokeWidth="2.4">
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      );
  }
}

function DiscoveryIcon({ icon }: { icon: WorldObject["icon"] }) {
  switch (icon) {
    case "well":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" />
          <path d="M5 19h14" />
        </svg>
      );
    case "bird":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 7h.01M3 16c4 0 7-3 7-7a4 4 0 0 1 8 0c0 5-4 10-10 10H3z" />
          <path d="M18 8l3 1-3 1" />
        </svg>
      );
    case "boat":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4v10M12 5l5 7h-5M4 17h16" />
        </svg>
      );
    case "butterfly":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 7v12M12 12C9 7 4 7 4 11c0 3 4 4 8 3M12 12c3-5 8-5 8-1 0 3-4 4-8 3" />
        </svg>
      );
  }
}

const PIN_STYLES: Record<WorldLocation["accent"], string> = {
  orange: "bg-adventure text-white shadow-[0_4px_0_#b82c07]",
  marigold: "bg-marigold text-ink shadow-[0_4px_0_#c77d0b]",
  sky: "bg-sky text-white shadow-[0_4px_0_#125c6d]",
  meadow: "bg-meadow text-white shadow-[0_4px_0_#2b6636]",
  muted: "bg-white/92 text-ink-muted shadow-sm",
};

/**
 * Layer D: Current 2D illustrated Starter Island renderer.
 * Consumes WorldRendererProps — keeps all coordinates isolated in worldLayout2d.ts.
 */
export function StarterIsland2D({
  locations,
  objects,
  handlers,
}: WorldRendererProps) {
  const t = useTranslations();

  return (
    <div className="relative overflow-hidden rounded-4xl border-4 border-surface bg-surface-sky shadow-[0_8px_0_#f1dec3]">
      <div className="relative aspect-video w-full">
        <Image
          src="/images/world-island-map.jpg"
          alt={t("world.mapAlt")}
          fill
          priority
          sizes="(max-width: 1152px) 100vw, 1104px"
          className="object-cover"
        />

        {/* Interactive exploration discovery objects */}
        {objects.map((obj) => {
          const anchor = WORLD_OBJECT_ANCHORS_2D[obj.id];
          const discovered = handlers.discoveredObjectIds.includes(obj.id);
          return (
            <button
              key={obj.id}
              type="button"
              onClick={() => handlers.onInteractObject(obj)}
              aria-label={t(obj.titleKey)}
              style={{
                left: `${anchor.xPercent}%`,
                top: `${anchor.yPercent}%`,
              }}
              className={`absolute z-10 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white transition-transform hover:scale-110 active:scale-95 sm:inline-flex ${
                discovered
                  ? "bg-meadow-soft text-meadow-lip shadow-sm"
                  : "animate-gentle-float bg-surface-sun text-marigold-deep shadow-[0_3px_0_#d99c26]"
              }`}
            >
              <DiscoveryIcon icon={obj.icon} />
            </button>
          );
        })}

        {/* Main interactive locations */}
        {locations.map((loc) => {
          const anchor = WORLD_LOCATION_ANCHORS_2D[loc.id];
          const isSelected = handlers.selectedLocationId === loc.id;
          return (
            <button
              key={loc.id}
              type="button"
              onClick={() => handlers.onSelectLocation(loc)}
              aria-label={t(loc.titleKey)}
              style={{
                left: `${anchor.xPercent}%`,
                top: `${anchor.yPercent}%`,
              }}
              className={`absolute z-20 inline-flex min-h-10 -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border-2 border-white px-2.5 py-1.5 font-display text-[11px] font-extrabold transition-transform hover:scale-105 active:translate-y-0.5 sm:min-h-12 sm:px-4 sm:text-sm ${
                PIN_STYLES[loc.accent]
              } ${isSelected ? "ring-4 ring-white/80" : ""} ${
                loc.available ? "" : "hidden md:inline-flex"
              }`}
            >
              <LocationIcon icon={loc.icon} />
              <span className="whitespace-nowrap">{t(loc.titleKey)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
