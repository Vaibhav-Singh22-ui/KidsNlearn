import Image from "next/image";
import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

type ParentPageProps = {
  params: Promise<{ locale: string }>;
};

export default function ParentPage({ params }: ParentPageProps) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations("parent");

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-border-parent bg-parent-bg p-5 text-parent-ink sm:p-8">
      {/* Calm, distinct editorial header for parents */}
      <div className="grid gap-6 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7">
          <span className="inline-flex rounded-full border border-parent-accent/25 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-parent-accent">
            {t("eyebrow")}
          </span>
          <h1 className="mt-3 font-sans text-3xl font-bold leading-tight text-parent-ink sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-3 max-w-prose text-base text-parent-muted sm:text-lg">
            {t("description")}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-parent-accent px-5 text-sm font-semibold text-white transition-colors hover:opacity-90"
            >
              {t("backToKids")}
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border-parent bg-white px-5 text-sm font-semibold text-parent-ink transition-colors hover:bg-cream"
            >
              {t("aboutLink")}
            </Link>
          </div>
        </div>

        <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-border-parent bg-white md:col-span-5">
          <Image
            src="/images/parent-zone.jpg"
            alt={t("imageAlt")}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Learning design summary */}
      <section className="rounded-2xl border border-border-parent bg-parent-card p-5 sm:p-6">
        <h2 className="font-sans text-xl font-bold text-parent-ink">
          {t("learningTitle")}
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {(["age", "skills", "feedback"] as const).map((card) => (
            <article
              key={card}
              className="rounded-xl border border-border-parent/80 bg-parent-bg/60 p-4"
            >
              <h3 className="text-base font-bold text-parent-ink">
                {t(`learningCards.${card}Title`)}
              </h3>
              <p className="mt-1.5 text-sm text-parent-muted">
                {t(`learningCards.${card}Text`)}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Safety & Privacy checklist */}
      <section className="rounded-2xl border border-border-parent bg-parent-card p-5 sm:p-6">
        <h2 className="font-sans text-xl font-bold text-parent-ink">
          {t("safetyTitle")}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {(["noData", "noAds", "noVideos", "noStorage"] as const).map(
            (item) => (
              <article
                key={item}
                className="flex items-start gap-3 rounded-xl border border-border-parent/80 p-4"
              >
                <span
                  aria-hidden="true"
                  className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-parent-accent/12 text-parent-accent"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-base font-bold text-parent-ink">
                    {t(`safetyItems.${item}Title`)}
                  </h3>
                  <p className="mt-1 text-sm text-parent-muted">
                    {t(`safetyItems.${item}Text`)}
                  </p>
                </div>
              </article>
            )
          )}
        </div>
      </section>

      {/* Supervision & exit guide */}
      <section className="rounded-2xl border border-border-parent bg-white p-5 sm:p-6">
        <h2 className="font-sans text-lg font-bold text-parent-ink">
          {t("guideTitle")}
        </h2>
        <p className="mt-2 max-w-prose text-sm text-parent-muted sm:text-base">
          {t("guideText")}
        </p>
        <p className="mt-3 rounded-xl bg-parent-bg p-3.5 text-sm text-parent-muted">
          {t("audioTip")}
        </p>
      </section>
    </div>
  );
}
