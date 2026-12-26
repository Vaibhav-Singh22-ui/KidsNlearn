import Image from "next/image";
import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { MascotGuide } from "@/components/ui/MascotGuide";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default function HomePage({ params }: HomePageProps) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations("home");

  const destinations = [
    {
      key: "island",
      href: "/world",
      bg: "bg-surface-peach border-adventure/25",
      accent: "text-adventure",
      icon: (
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 17c3-2 6-2 9 0s6 2 9 0" />
          <path d="M5 14a7 7 0 0 1 14 0" />
          <circle cx="12" cy="7" r="2.4" />
        </svg>
      ),
    },
    {
      key: "activity",
      href: "/activity",
      bg: "bg-surface-sun border-marigold/35",
      accent: "text-marigold-deep",
      icon: (
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor">
          <polygon points="6 4 20 12 6 20 6 4" />
        </svg>
      ),
    },
    {
      key: "story",
      href: "/stories",
      bg: "bg-surface-sky border-border-sky",
      accent: "text-sky",
      icon: (
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5v-13z" />
          <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5v-13z" />
        </svg>
      ),
    },
    {
      key: "safe",
      href: "/parent",
      bg: "bg-surface-rose border-berry/25",
      accent: "text-berry",
      icon: (
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      ),
    },
  ] as const;

  return (
    <>
      {/* Storybook Welcome Hero — visual first, minimal reading */}
      <section
        aria-labelledby="home-hero-heading"
        className="overflow-hidden rounded-4xl border-4 border-surface bg-surface shadow-[0_8px_0_#f1dec3]"
      >
        <div className="grid lg:grid-cols-12">
          <div className="flex flex-col items-center justify-center gap-4 p-6 text-center sm:p-8 lg:col-span-5 lg:items-start lg:p-10 lg:text-left">
            <MascotGuide mood="idle" alt={t("mascotAlt")} size="md" />
            <h1
              id="home-hero-heading"
              className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl"
            >
              {t("title")}
            </h1>

            <div className="mt-1 flex w-full flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/world"
                className="btn-tactile-orange inline-flex min-h-15 items-center justify-center gap-2 rounded-full px-8 font-display text-xl font-extrabold"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="currentColor"
                >
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                <span>{t("startAdventure")}</span>
              </Link>
              <Link
                href="/stories"
                className="btn-tactile-sky inline-flex min-h-15 items-center justify-center gap-2 rounded-full px-7 font-display text-lg font-extrabold"
              >
                <span>{t("readStory")}</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 lg:justify-start">
              <Link
                href="/about"
                className="inline-flex min-h-10 items-center font-display text-sm font-bold text-ink-muted underline-offset-4 hover:text-ink hover:underline"
              >
                {t("howToPlay")}
              </Link>
              <Link
                href="/parent"
                className="inline-flex min-h-10 items-center font-display text-sm font-bold text-sky underline-offset-4 hover:underline"
              >
                {t("parentAccess")}
              </Link>
            </div>
          </div>

          <div className="relative aspect-16/10 w-full bg-surface-sky lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
            <Image
              src="/images/hero-adventure.jpg"
              alt={t("heroAlt")}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Big visual icon destination buttons — zero paragraphs */}
      <nav
        aria-label={t("highlightsTitle")}
        className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4"
      >
        {destinations.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={`group flex min-h-32 flex-col items-center justify-center gap-2.5 rounded-3xl border-3 p-5 text-center shadow-[0_5px_0_#f1dec3] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 ${item.bg}`}
          >
            <span
              aria-hidden="true"
              className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-surface shadow-xs transition-transform group-hover:scale-105 ${item.accent}`}
            >
              {item.icon}
            </span>
            <span className="font-display text-lg font-extrabold text-ink sm:text-xl">
              {t(`highlights.${item.key}Title`)}
            </span>
          </Link>
        ))}
      </nav>
    </>
  );
}
