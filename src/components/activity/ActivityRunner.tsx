"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { evaluateAnswer, getActivityById } from "@/domain/activities";
import type { ActivityId, CharacterState } from "@/domain/types";
import { useReadAloud } from "@/hooks/useReadAloud";
import { ListenButton } from "@/components/ui/ListenButton";
import { MascotGuide } from "@/components/ui/MascotGuide";

const CORRECT_DELAY_MS = 1750;
const FINAL_DELAY_MS = 1950;
const RETRY_UNLOCK_MS = 1100;

/**
 * Generic renderer-independent learning activity player.
 * Works for every ActivityDefinition in src/domain/activities.ts
 * with auto-advance, voice cues, gentle retry, and zero manual Next button.
 */
export function ActivityRunner({ activityId }: { activityId: ActivityId }) {
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslations();
  const activity = getActivityById(activityId);

  const {
    isSupported,
    isMuted,
    isSpeaking,
    toggleMute,
    speak,
    playChime,
    stop,
  } = useReadAloud(locale);

  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [phase, setPhase] = useState<"playing" | "tryAgain" | "correct">(
    "playing"
  );
  const [isLocked, setIsLocked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hasSpokenRound, setHasSpokenRound] = useState(false);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearScheduled = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearScheduled();
      stop();
    };
  }, [clearScheduled, stop, locale, activityId]);

  const question = activity.questions[roundIndex];
  const promptText = t(question.promptKey);
  const hintText = t(question.hintKey);
  const isLastRound = roundIndex === activity.questions.length - 1;

  useEffect(() => {
    if (!hasSpokenRound || phase !== "playing") return;
    speak(promptText);
  }, [hasSpokenRound, phase, promptText, speak]);

  const mascotMood: CharacterState =
    phase === "correct"
      ? "happy"
      : phase === "tryAgain"
        ? "encouraging"
        : isSpeaking
          ? "speaking"
          : "listening";

  const bubbleText =
    phase === "correct"
      ? t("activity.correctTitle")
      : phase === "tryAgain"
        ? t("activity.tryAgainTitle")
        : promptText;

  function handleListenPrompt() {
    setHasSpokenRound(true);
    speak(promptText);
  }

  function handleShowHint() {
    setShowHint(true);
    speak(hintText);
  }

  function handleSelect(choiceId: string) {
    if (isLocked || phase === "correct") return;

    clearScheduled();
    setSelectedChoiceId(choiceId);
    setHasSpokenRound(true);

    const result = evaluateAnswer(question.targetChoiceId, choiceId);

    if (result.isCorrect) {
      setIsLocked(true);
      setPhase("correct");
      playChime("success");
      speak(t("activity.correctVoice"));

      timeoutRef.current = setTimeout(
        () => {
          timeoutRef.current = null;
          stop();
          if (isLastRound) {
            router.push(`/activity/complete?activity=${activityId}`);
            return;
          }
          setRoundIndex((prev) => prev + 1);
          setSelectedChoiceId(null);
          setShowHint(false);
          setPhase("playing");
          setIsLocked(false);
        },
        isLastRound ? FINAL_DELAY_MS : CORRECT_DELAY_MS
      );
    } else {
      setIsLocked(true);
      setPhase("tryAgain");
      setShowHint(result.shouldRevealHint);
      playChime("gentle");
      speak(t("activity.tryAgainVoice"));

      timeoutRef.current = setTimeout(() => {
        timeoutRef.current = null;
        setSelectedChoiceId(null);
        setPhase("playing");
        setIsLocked(false);
      }, RETRY_UNLOCK_MS);
    }
  }

  const completedCount = phase === "correct" ? roundIndex + 1 : roundIndex;
  const pathPercent = Math.min(
    100,
    (completedCount / activity.questions.length) * 100
  );

  return (
    <div className="flex flex-col gap-5">
      {/* Visual fox journey path */}
      <div
        role="progressbar"
        aria-valuenow={completedCount}
        aria-valuemin={0}
        aria-valuemax={activity.questions.length}
        aria-label={t("activity.pathLabel", {
          current: roundIndex + 1,
          total: activity.questions.length,
        })}
        className="rounded-3xl border-2 border-border-warm bg-surface px-5 py-4 shadow-[0_4px_0_#f1dec3]"
      >
        <div className="relative flex items-center justify-between">
          <div
            aria-hidden="true"
            className="absolute inset-x-4 top-1/2 h-2 -translate-y-1/2 rounded-full bg-cream-deep"
          />
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-4 h-2 -translate-y-1/2 rounded-full bg-marigold transition-all duration-500 ease-out"
            style={{ width: `calc((100% - 2rem) * ${pathPercent / 100})` }}
          />

          {activity.questions.map((q, idx) => {
            const done = idx < completedCount;
            const current = idx === roundIndex && phase !== "correct";
            return (
              <span
                key={q.id}
                aria-hidden="true"
                className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-3 transition-all duration-300 ${
                  done
                    ? "scale-105 border-meadow bg-meadow-soft text-meadow-lip"
                    : current
                      ? "scale-110 overflow-hidden border-adventure bg-surface shadow-sm"
                      : "border-border-warm bg-cream text-border-warm"
                }`}
              >
                {current ? (
                  <Image
                    src="/images/mascot-wave.jpg"
                    alt=""
                    width={40}
                    height={40}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                    <path d="M12 2l2.6 6.2L21 9l-4.8 4.4L17.6 20 12 16.6 6.4 20l1.4-6.6L3 9l6.4-.8L12 2z" />
                  </svg>
                )}
              </span>
            );
          })}

          <span
            aria-hidden="true"
            className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-3 transition-all duration-300 ${
              completedCount === activity.questions.length
                ? "scale-115 border-adventure bg-adventure text-white"
                : "border-adventure/40 bg-adventure-soft text-adventure"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 10.5L12 3l9 7.5" />
              <path d="M5 10v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9" />
            </svg>
          </span>
        </div>
      </div>

      {/* Mascot guide & short spoken prompt */}
      <div
        className={`flex flex-col items-center gap-4 rounded-4xl border-3 p-5 shadow-[0_6px_0_#f1dec3] transition-colors sm:flex-row sm:p-6 ${
          phase === "correct"
            ? "border-meadow bg-meadow-soft"
            : phase === "tryAgain"
              ? "border-marigold bg-surface-sun"
              : "border-border-warm bg-surface-sun"
        }`}
      >
        <MascotGuide
          mood={mascotMood}
          alt={t("activity.mascotAlt")}
          size="lg"
        />

        <div className="flex flex-1 flex-col items-center gap-3 text-center sm:items-start sm:text-left">
          <p
            role="status"
            aria-live="polite"
            className="font-display text-2xl font-extrabold leading-snug text-ink sm:text-4xl"
          >
            {bubbleText}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
            <ListenButton
              size="lg"
              isSupported={isSupported}
              isMuted={isMuted}
              isSpeaking={isSpeaking}
              label={t("activity.listenPrompt")}
              onListen={handleListenPrompt}
              onStop={stop}
              onToggleMute={toggleMute}
            />

            <button
              type="button"
              onClick={handleShowHint}
              disabled={isLocked}
              aria-label={t("activity.hintButton")}
              className="btn-tactile-marigold inline-flex min-h-14 items-center gap-1.5 rounded-full px-5 font-display text-base font-bold disabled:opacity-55"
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
                <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2v.3h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" />
              </svg>
              <span>{t("activity.hintButton")}</span>
            </button>
          </div>

          {showHint && phase !== "correct" ? (
            <p className="animate-soft-pop rounded-2xl border-2 border-marigold/45 bg-surface px-4 py-2 font-display text-base font-bold text-ink">
              {hintText}
            </p>
          ) : null}
        </div>
      </div>

      {/* 3 large illustrated answer choices */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {question.choices.map((choice) => {
          const isSelected = selectedChoiceId === choice.id;
          const isCorrectChoice = phase === "correct" && isSelected;
          const isGentleRetry = phase === "tryAgain" && isSelected;
          const isHintSpotlight =
            showHint &&
            phase === "playing" &&
            choice.id === question.targetChoiceId;

          return (
            <button
              key={`${question.id}-${choice.id}`}
              type="button"
              disabled={isLocked}
              onClick={() => handleSelect(choice.id)}
              aria-label={t(choice.labelKey)}
              aria-pressed={isSelected}
              className={`group flex min-h-40 flex-row items-center justify-center gap-4 rounded-4xl border-4 p-4 transition-all sm:min-h-60 sm:flex-col sm:gap-3 sm:p-5 ${
                isCorrectChoice
                  ? "animate-mascot-hop border-meadow bg-meadow-soft shadow-[0_7px_0_#2b6636]"
                  : isGentleRetry
                    ? "animate-gentle-nudge border-marigold bg-surface-sun shadow-[0_6px_0_#c77d0b]"
                    : isHintSpotlight
                      ? "border-marigold bg-surface shadow-[0_7px_0_#c77d0b] ring-4 ring-surface-sun"
                      : "border-border-warm bg-surface shadow-[0_7px_0_#f1dec3] hover:border-adventure/60 hover:bg-surface-peach/30 active:translate-y-0.5"
              } disabled:cursor-default`}
            >
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-3xl bg-cream sm:h-36 sm:w-36">
                <Image
                  src={choice.imageSrc}
                  alt={t(choice.altKey)}
                  fill
                  sizes="(max-width: 640px) 112px, 144px"
                  className="object-contain p-1 transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <span className="font-display text-2xl font-extrabold text-ink sm:text-xl">
                {t(choice.labelKey)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
