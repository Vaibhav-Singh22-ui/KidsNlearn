"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LOCATION_THUMBNAILS } from "@/data/worldLayout3d";
import type { WorldLocation } from "@/domain/types";

type LocationDetailPanelProps = {
  location: WorldLocation | null;
  onClose: () => void;
  onNavigate?: () => void;
  floating?: boolean;
};

/**
 * Accessible illustrated Location Information Panel shared by 3D and 2D modes.
 * Displays artwork thumbnail, name, short friendly description, primary launch action
 * (or clear Coming Soon state for Puzzle Hill), and a Close control.
 */
export function LocationDetailPanel({
  location,
  onClose,
  onNavigate,
  floating = false,
}: LocationDetailPanelProps) {
  const t = useTranslations();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!location) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [location, onClose]);

  if (!location) return null;

  const thumbnail = LOCATION_THUMBNAILS[location.id];
  const isSvg = thumbnail.endsWith(".svg");
  const primaryLabel =
    location.kind === "story"
      ? t("locationPanel.readStory")
      : t("locationPanel.startAction");

  return (
    <div
      role="dialog"
      aria-labelledby={titleId}
      className={`animate-soft-pop flex flex-col gap-4 rounded-3xl border-3 border-border-warm bg-surface p-4 shadow-lg sm:flex-row sm:items-center sm:p-5 ${
        floating
          ? "w-full max-w-xl"
          : "w-full shadow-[0_6px_0_#f1dec3]"
      }`}
    >
      <div
        className={`relative h-28 w-full shrink-0 overflow-hidden rounded-2xl border-2 border-border-warm bg-cream sm:h-28 sm:w-36 ${
          isSvg ? "p-2" : ""
        }`}
      >
        <Image
          src={thumbnail}
          alt={t(location.titleKey)}
          fill
          sizes="(max-width: 640px) 100vw, 144px"
          className={isSvg ? "object-contain p-2" : "object-cover"}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <span
            className={`inline-flex rounded-full px-3 py-0.5 font-display text-xs font-bold ${
              location.available
                ? location.accent === "orange"
                  ? "bg-adventure-soft text-adventure"
                  : location.accent === "marigold"
                    ? "bg-surface-sun text-marigold-deep"
                    : "bg-sky-soft text-sky"
                : "bg-cream-deep text-ink-muted"
            }`}
          >
            {t(location.badgeKey)}
          </span>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t("locationPanel.closeAria")}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-cream-deep hover:text-ink"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <h2
          id={titleId}
          className="font-display text-2xl font-extrabold leading-tight text-ink"
        >
          {t(location.titleKey)}
        </h2>
        <p className="text-sm text-ink-muted sm:text-base">
          {t(location.shortHintKey)}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-2.5">
          {location.available && location.route ? (
            <Link
              href={location.route}
              onClick={onNavigate}
              className="btn-tactile-orange inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-6 font-display text-base font-bold"
            >
              <span>{primaryLabel}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </Link>
          ) : (
            <span className="inline-flex min-h-11 items-center gap-1.5 rounded-2xl border-2 border-dashed border-border-warm bg-cream px-4 font-display text-sm font-bold text-ink-muted">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
              >
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              <span>{t("locationPanel.comingSoonNotice")}</span>
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            className="btn-tactile-cream inline-flex min-h-12 items-center justify-center rounded-2xl px-5 font-display text-sm font-bold"
          >
            {t("locationPanel.keepExploring")}
          </button>
        </div>
      </div>
    </div>
  );
}
