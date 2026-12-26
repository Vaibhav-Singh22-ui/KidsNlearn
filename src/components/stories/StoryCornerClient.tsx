"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SAMPLE_STORY_PAGES } from "@/data/stories";
import { useReadAloud } from "@/hooks/useReadAloud";
import { ListenButton } from "@/components/ui/ListenButton";
import { MascotGuide } from "@/components/ui/MascotGuide";

export function StoryCornerClient() {
  const locale = useLocale();
  const t = useTranslations("stories");
  const tCommon = useTranslations("common");
  const { isSupported, isMuted, isSpeaking, toggleMute, speak, stop } =
    useReadAloud(locale);

  const [isReading, setIsReading] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);

  useEffect(() => {
    return () => stop();
  }, [stop, locale]);

  const currentPage = SAMPLE_STORY_PAGES[pageIndex];
  const isFirst = pageIndex === 0;
  const isLast = pageIndex === SAMPLE_STORY_PAGES.length - 1;

  function openStory() {
    stop();
    setPageIndex(0);
    setIsReading(true);
  }

  function closeStory() {
    stop();
    setIsReading(false);
  }

  function goPrev() {
    stop();
    setPageIndex((p) => Math.max(0, p - 1));
  }

  function goNext() {
    stop();
    setPageIndex((p) => Math.min(SAMPLE_STORY_PAGES.length - 1, p + 1));
  }

  if (isReading) {
    const title = t(`pages.${currentPage.id}.title`);
    const body = t(`pages.${currentPage.id}.text`);

    return (
      <div className="animate-soft-pop flex flex-col gap-4">
        {/* Minimal top controls + visual page dots */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={closeStory}
            aria-label={t("closeStory")}
            className="btn-tactile-cream inline-flex min-h-12 items-center gap-1.5 rounded-full px-4 font-display text-sm font-bold"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <span>{t("closeStory")}</span>
          </button>

          <div
            className="flex items-center gap-2"
            aria-label={t("pageCounter", {
              current: pageIndex + 1,
              total: SAMPLE_STORY_PAGES.length,
            })}
          >
            {SAMPLE_STORY_PAGES.map((p, idx) => (
              <span
                key={p.id}
                aria-hidden="true"
                className={`h-3 rounded-full transition-all ${
                  idx === pageIndex ? "w-8 bg-sky" : "w-3 bg-border-sky"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Illustration-dominant storybook page */}
        <article className="overflow-hidden rounded-4xl border-4 border-surface bg-surface shadow-[0_8px_0_#f1dec3]">
          <div className="relative aspect-16/10 w-full bg-surface-sky sm:aspect-video">
            <Image
              src={currentPage.imageSrc}
              alt={t(`pages.${currentPage.id}.alt`)}
              fill
              priority
              sizes="(max-width: 1152px) 100vw, 1080px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-4 p-5 sm:p-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  {title}
                </h2>
                <p className="mt-1.5 max-w-prose text-base leading-relaxed text-ink-muted sm:text-lg">
                  {body}
                </p>
              </div>
              <div className="shrink-0">
                <ListenButton
                  size="lg"
                  isSupported={isSupported}
                  isMuted={isMuted}
                  isSpeaking={isSpeaking}
                  label={tCommon("listen")}
                  onListen={() => speak(`${title}. ${body}`)}
                  onStop={stop}
                  onToggleMute={toggleMute}
                />
              </div>
            </div>

            {isLast ? (
              <div className="flex flex-col items-center gap-4 rounded-3xl border-2 border-border-warm bg-surface-sun p-5 sm:flex-row">
                <MascotGuide
                  mood="celebrating"
                  alt={t("endTitle")}
                  size="sm"
                />
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="font-display text-xl font-extrabold text-ink">
                    {t("endTitle")}
                  </h3>
                </div>
                <div className="flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={openStory}
                    className="btn-tactile-sky inline-flex min-h-12 items-center justify-center rounded-full px-5 font-display text-base font-bold"
                  >
                    {t("readAgain")}
                  </button>
                  <Link
                    href="/activity"
                    className="btn-tactile-orange inline-flex min-h-12 items-center justify-center rounded-full px-5 font-display text-base font-bold"
                  >
                    {t("playActivity")}
                  </Link>
                </div>
              </div>
            ) : null}

            {/* Large visual manual Previous / Next controls for child-paced reading */}
            <div className="flex items-center justify-between gap-4 border-t-2 border-border-warm pt-4">
              <button
                type="button"
                onClick={goPrev}
                disabled={isFirst}
                aria-label={tCommon("previous")}
                className="btn-tactile-cream inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-2xl px-5 font-display text-lg font-bold disabled:opacity-40 sm:max-w-52"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
                <span>{tCommon("previous")}</span>
              </button>

              <button
                type="button"
                onClick={goNext}
                disabled={isLast}
                aria-label={tCommon("next")}
                className="btn-tactile-orange inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-2xl px-6 font-display text-lg font-bold disabled:opacity-40 sm:max-w-52"
              >
                <span>{tCommon("next")}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Big illustration-first story cover */}
      <article className="overflow-hidden rounded-4xl border-4 border-surface bg-surface shadow-[0_8px_0_#f1dec3]">
        <div className="relative aspect-16/10 w-full bg-surface-sun md:aspect-16/9">
          <Image
            src="/images/story-cover.jpg"
            alt={t("coverAlt")}
            fill
            priority
            sizes="(max-width: 1152px) 100vw, 1080px"
            className="object-cover"
          />
          <span className="absolute top-4 left-4 rounded-full bg-white/92 px-3.5 py-1 font-display text-xs font-extrabold text-sky shadow-xs">
            {t("featuredTag")}
          </span>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 p-5 text-center sm:flex-row sm:p-7 sm:text-left">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-ink">
              {t("featuredTitle")}
            </h2>
            <p className="mt-1 text-sm font-semibold text-ink-muted">
              {t("featuredMeta")}
            </p>
          </div>
          <button
            type="button"
            onClick={openStory}
            className="btn-tactile-orange inline-flex min-h-14 w-full shrink-0 items-center justify-center gap-2 rounded-full px-8 font-display text-lg font-bold sm:w-auto"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="currentColor"
            >
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
            <span>{t("readNow")}</span>
          </button>
        </div>
      </article>

      {/* Quiet compact row of upcoming curated tales */}
      <div className="grid gap-3 sm:grid-cols-3">
        {(["one", "two", "three"] as const).map((key) => (
          <div
            key={key}
            className="flex items-center justify-between gap-2 rounded-3xl border-2 border-dashed border-border-warm bg-cream-deep/60 px-4 py-3.5"
          >
            <span className="font-display text-sm font-bold text-ink">
              {t(`upcomingItems.${key}`)}
            </span>
            <span className="shrink-0 rounded-full bg-surface px-2.5 py-0.5 font-display text-[11px] font-bold text-marigold-deep">
              {tCommon("comingSoon")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
