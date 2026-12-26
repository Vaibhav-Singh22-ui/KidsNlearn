"use client";

import { useTranslations } from "next-intl";

type ListenButtonProps = {
  isSupported: boolean;
  isMuted: boolean;
  isSpeaking: boolean;
  label: string;
  onListen: () => void;
  onStop: () => void;
  onToggleMute: () => void;
  size?: "md" | "lg";
  hideUnsupportedNote?: boolean;
};

export function ListenButton({
  isSupported,
  isMuted,
  isSpeaking,
  label,
  onListen,
  onStop,
  onToggleMute,
  size = "md",
  hideUnsupportedNote = false,
}: ListenButtonProps) {
  const tCommon = useTranslations("common");
  const isLarge = size === "lg";

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={isSpeaking ? onStop : onListen}
        disabled={!isSupported || isMuted}
        aria-label={isSpeaking ? tCommon("stopAudio") : label}
        className={`btn-tactile-sky inline-flex items-center gap-2 rounded-full font-display font-bold disabled:cursor-not-allowed disabled:opacity-55 ${
          isLarge
            ? "min-h-14 px-6 text-lg"
            : "min-h-12 px-5 text-base"
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={isLarge ? "h-6 w-6" : "h-5 w-5"}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 5L6 9H3v6h3l5 4V5z" />
          {isSpeaking ? (
            <>
              <path d="M15.5 8.5a5 5 0 0 1 0 7" className="animate-pulse" />
              <path d="M18.5 5.5a9 9 0 0 1 0 13" className="animate-pulse" />
            </>
          ) : (
            <>
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M18.5 5.5a9 9 0 0 1 0 13" />
            </>
          )}
        </svg>
        <span>{isSpeaking ? tCommon("stopAudio") : label}</span>
      </button>

      <button
        type="button"
        onClick={onToggleMute}
        aria-pressed={isMuted}
        aria-label={isMuted ? tCommon("soundOff") : tCommon("soundOn")}
        title={isMuted ? tCommon("soundOff") : tCommon("soundOn")}
        className={`btn-tactile-cream inline-flex items-center justify-center rounded-full font-display font-bold ${
          isLarge ? "min-h-14 min-w-14 px-3.5 text-sm" : "min-h-12 min-w-12 px-3.5 text-sm"
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 5L6 9H3v6h3l5 4V5z" />
          {isMuted ? (
            <path d="M22 9l-6 6M16 9l6 6" />
          ) : (
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          )}
        </svg>
      </button>

      {!isSupported && !hideUnsupportedNote ? (
        <p className="w-full text-xs font-medium text-ink-muted">
          {tCommon("audioUnavailable")}
        </p>
      ) : null}
    </div>
  );
}
