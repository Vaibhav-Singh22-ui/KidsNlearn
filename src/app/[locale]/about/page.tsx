import Image from "next/image";
import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export default function AboutPage({ params }: AboutPageProps) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations("about");

  const steps = [
    {
      key: "one",
      bg: "bg-surface-peach border-adventure/25",
      color: "text-adventure",
      icon: (
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z" />
          <path d="M9 4v14M15 6v14" />
        </svg>
      ),
    },
    {
      key: "two",
      bg: "bg-surface-sun border-marigold/35",
      color: "text-marigold-deep",
      icon: (
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 5L6 9H3v6h3l5 4V5z" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        </svg>
      ),
    },
    {
      key: "three",
      bg: "bg-surface-sky border-border-sky",
      color: "text-sky",
      icon: (
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5v-13z" />
          <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5v-13z" />
        </svg>
      ),
    },
  ] as const;

  return (
    <>
      <section className="overflow-hidden rounded-4xl border-4 border-surface bg-surface shadow-[0_8px_0_#f1dec3]">
        <div className="grid lg:grid-cols-12">
          <div className="flex flex-col items-center justify-center gap-4 p-6 text-center sm:p-8 lg:col-span-6 lg:items-start lg:text-left">
            <h1 className="font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
              {t("title")}
            </h1>
            <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link
                href="/world"
                className="btn-tactile-orange inline-flex min-h-14 items-center justify-center rounded-full px-7 font-display text-lg font-extrabold"
              >
                {t("ctaStart")}
              </Link>
              <Link
                href="/parent"
                className="btn-tactile-cream inline-flex min-h-14 items-center justify-center rounded-full px-6 font-display text-base font-bold"
              >
                {t("ctaParent")}
              </Link>
            </div>
          </div>

          <div className="relative aspect-4/3 w-full bg-surface-sun lg:col-span-6 lg:aspect-auto lg:min-h-72">
            <Image
              src="/images/about-play.jpg"
              alt={t("imageAlt")}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3 crisp visual steps */}
      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step) => (
          <article
            key={step.key}
            className={`flex flex-col items-center gap-3 rounded-3xl border-3 p-6 text-center shadow-[0_5px_0_#f1dec3] ${step.bg}`}
          >
            <span
              aria-hidden="true"
              className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-surface shadow-xs ${step.color}`}
            >
              {step.icon}
            </span>
            <h2 className="font-display text-xl font-extrabold text-ink">
              {t(`steps.${step.key}Title`)}
            </h2>
          </article>
        ))}
      </div>

      {/* Concise parent tips */}
      <section className="rounded-3xl border-2 border-border-parent bg-parent-bg p-5 text-parent-ink sm:p-6">
        <h2 className="font-sans text-lg font-bold">
          {t("parentGuidanceTitle")}
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-parent-muted sm:text-base">
          {(["one", "two", "three"] as const).map((key) => (
            <li key={key} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-2 w-2 shrink-0 rounded-full bg-parent-accent"
              />
              <span>{t(`parentGuidance.${key}`)}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
