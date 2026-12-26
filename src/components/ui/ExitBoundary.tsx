"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MascotGuide } from "./MascotGuide";

export function ExitBoundary({ parentMode = false }: { parentMode?: boolean }) {
  const tNav = useTranslations("nav");
  const tDialog = useTranslations("exitDialog");
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();
  const descId = useId();
  const stayButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    stayButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={tNav("exitAria")}
        title={tNav("exit")}
        className={`inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-xl px-2.5 text-sm font-bold transition-colors sm:px-3 ${
          parentMode
            ? "text-parent-muted hover:bg-white hover:text-parent-ink"
            : "text-ink-muted hover:bg-cream-deep/80 hover:text-ink"
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7" />
          <path d="M10 12h10" />
          <path d="M17 9l3 3-3 3" />
        </svg>
        <span className="hidden font-display sm:inline">{tNav("exit")}</span>
      </button>

      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
            className="animate-soft-pop flex w-full max-w-sm flex-col items-center rounded-3xl border-2 border-border-warm bg-cream p-6 text-center shadow-xl sm:p-7"
          >
            <MascotGuide
              mood="idle"
              alt={tDialog("mascotAlt")}
              size="md"
              className="mb-3"
            />

            <h2
              id={titleId}
              className="font-display text-2xl font-extrabold text-ink"
            >
              {tDialog("title")}
            </h2>
            <p id={descId} className="mt-2 text-base text-ink-muted">
              {tDialog("description")}
            </p>
            <p className="mt-3 rounded-2xl bg-surface px-3.5 py-2 text-xs font-medium text-ink-muted">
              {tDialog("doneHint")}
            </p>
            <div className="mt-5 flex w-full flex-col gap-2.5 sm:flex-row">
              <button
                ref={stayButtonRef}
                type="button"
                onClick={() => setIsOpen(false)}
                className="btn-tactile-orange inline-flex min-h-12 flex-1 items-center justify-center rounded-2xl px-4 font-display text-base font-bold"
              >
                {tDialog("stayButton")}
              </button>
              <Link
                href="/parent"
                onClick={() => setIsOpen(false)}
                className="inline-flex min-h-12 flex-1 items-center justify-center rounded-2xl border-2 border-border-warm bg-surface px-4 font-display text-base font-bold text-ink transition-colors hover:bg-surface-sun"
              >
                {tDialog("parentButton")}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
