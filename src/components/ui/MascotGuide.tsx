"use client";

import Image from "next/image";

export type MascotMood =
  | "idle"
  | "speaking"
  | "listening"
  | "happy"
  | "encouraging"
  | "celebrating";

type MascotGuideProps = {
  mood?: MascotMood;
  alt: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const SIZE_CLASSES: Record<NonNullable<MascotGuideProps["size"]>, string> = {
  sm: "h-16 w-16 sm:h-20 sm:w-20",
  md: "h-24 w-24 sm:h-28 sm:w-28",
  lg: "h-28 w-28 sm:h-36 sm:w-36",
};

const RING_CLASSES: Record<MascotMood, string> = {
  idle: "border-surface ring-4 ring-surface-sun",
  speaking: "border-sky ring-4 ring-sky-soft",
  listening: "border-surface ring-4 ring-border-sky",
  happy: "border-meadow ring-4 ring-meadow-soft",
  encouraging: "border-marigold ring-4 ring-surface-sun",
  celebrating: "border-adventure ring-4 ring-surface-sun",
};

const MOTION_CLASSES: Record<MascotMood, string> = {
  idle: "animate-gentle-float",
  speaking: "animate-mascot-speak",
  listening: "animate-mascot-listen",
  happy: "animate-mascot-hop",
  encouraging: "animate-mascot-sway",
  celebrating: "animate-mascot-celebrate",
};

export function MascotGuide({
  mood = "idle",
  alt,
  size = "md",
  className = "",
}: MascotGuideProps) {
  const imageSrc =
    mood === "celebrating"
      ? "/images/activity-complete.jpg"
      : "/images/mascot-wave.jpg";

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center ${SIZE_CLASSES[size]} ${className}`}
      data-mascot-mood={mood}
    >
      <div
        className={`relative h-full w-full overflow-hidden rounded-full border-4 bg-cream shadow-md transition-colors ${RING_CLASSES[mood]} ${MOTION_CLASSES[mood]}`}
      >
        <Image
          src={imageSrc}
          alt={alt}
          fill
          sizes={size === "lg" ? "144px" : size === "md" ? "112px" : "80px"}
          className="object-cover"
        />
      </div>

      {/* Subtle sound-wave indicator while speaking */}
      {mood === "speaking" ? (
        <span
          aria-hidden="true"
          className="absolute -right-1 -bottom-1 inline-flex h-8 items-end gap-0.5 rounded-full border-2 border-white bg-sky px-2 py-1.5 shadow-sm"
        >
          <span className="animate-sound-bar h-3 w-1 rounded-full bg-white" />
          <span
            className="animate-sound-bar h-4 w-1 rounded-full bg-white"
            style={{ animationDelay: "120ms" }}
          />
          <span
            className="animate-sound-bar h-2.5 w-1 rounded-full bg-white"
            style={{ animationDelay: "240ms" }}
          />
        </span>
      ) : null}

      {/* Twinkling golden stars on happy / celebrating moods */}
      {mood === "happy" || mood === "celebrating" ? (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="animate-twinkle-star absolute -top-2 -right-2 h-7 w-7 text-marigold drop-shadow-xs"
            fill="currentColor"
          >
            <path d="M12 2l2.6 6.2L21 9l-4.8 4.4L17.6 20 12 16.6 6.4 20l1.4-6.6L3 9l6.4-.8L12 2z" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="animate-twinkle-star absolute -bottom-1 -left-2 h-5 w-5 text-adventure drop-shadow-xs"
            fill="currentColor"
            style={{ animationDelay: "220ms" }}
          >
            <path d="M12 2l2.6 6.2L21 9l-4.8 4.4L17.6 20 12 16.6 6.4 20l1.4-6.6L3 9l6.4-.8L12 2z" />
          </svg>
        </>
      ) : null}

      {/* Soft warm dot badge on encouraging mood */}
      {mood === "encouraging" ? (
        <span
          aria-hidden="true"
          className="absolute -right-1 -bottom-1 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-marigold text-ink shadow-sm"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" />
          </svg>
        </span>
      ) : null}
    </div>
  );
}
