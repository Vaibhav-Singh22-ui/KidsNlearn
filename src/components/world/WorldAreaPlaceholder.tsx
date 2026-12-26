import { useTranslations } from "next-intl";

/**
 * Placeholder container reserving the future client-only 3D world boundary.
 * In Phase 3, a dynamically imported React Three Fiber scene (ssr: false)
 * and WebGL fallback will mount inside this dedicated world module.
 */
export function WorldAreaPlaceholder() {
  const t = useTranslations("world");

  return (
    <section
      id="world-preview"
      aria-labelledby="world-heading"
      className="rounded-3xl border border-border-soft bg-surface p-5 shadow-xs sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wider text-leaf">
          {t("sectionLabel")}
        </p>
        <span className="rounded-full bg-surface-warm px-3 py-1 text-xs font-semibold text-amber">
          {t("status")}
        </span>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-5 lg:items-center">
        <div
          aria-hidden="true"
          className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-border-soft bg-surface-soft lg:col-span-3"
        >
          <svg
            viewBox="0 0 320 180"
            className="h-full w-full max-w-md p-4"
            fill="none"
          >
            <rect
              x="24"
              y="112"
              width="272"
              height="44"
              rx="22"
              fill="#d8e9dd"
            />
            <ellipse cx="160" cy="112" rx="108" ry="26" fill="#95c5a5" />
            <path
              d="M112 118C136 98 184 98 208 118"
              stroke="#fdf3dc"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="160" cy="76" r="20" fill="#f9e6b8" />
            <circle cx="160" cy="76" r="10" fill="#9a5b00" opacity="0.28" />
            <rect x="86" y="88" width="12" height="22" rx="4" fill="#6b8f7a" />
            <circle cx="92" cy="78" r="15" fill="#52916c" />
            <rect x="222" y="92" width="10" height="18" rx="4" fill="#6b8f7a" />
            <circle cx="227" cy="83" r="13" fill="#52916c" />
          </svg>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-2">
          <div>
            <h2
              id="world-heading"
              className="text-2xl font-bold leading-snug text-ink"
            >
              {t("title")}
            </h2>
            <p className="mt-2 text-base text-ink-muted">{t("description")}</p>
          </div>

          <div className="rounded-2xl bg-surface-soft p-4">
            <p className="text-sm font-bold text-ink">{t("guideSlotTitle")}</p>
            <p className="mt-1 text-sm text-ink-muted">{t("guideSlotText")}</p>
          </div>

          <p className="text-sm text-ink-muted">{t("fallbackNote")}</p>
        </div>
      </div>
    </section>
  );
}
