import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { ACTIVITY_LIST, getActivityById, isActivityId } from "@/domain/activities";
import { routing } from "@/i18n/routing";
import { ActivityRunner } from "@/components/activity/ActivityRunner";

type SlugActivityPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    ACTIVITY_LIST.map((activity) => ({
      locale,
      slug: activity.id,
    }))
  );
}

export default function SlugActivityPage({ params }: SlugActivityPageProps) {
  const { locale, slug } = use(params);
  setRequestLocale(locale);

  if (!isActivityId(slug)) {
    notFound();
  }

  const activity = getActivityById(slug);
  const t = useTranslations();

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
          {t(activity.titleKey)}
        </h1>
        <Link
          href="/world"
          className="btn-tactile-cream inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full px-4 font-display text-sm font-bold"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
          <span>{t("common.backToWorld")}</span>
        </Link>
      </div>

      {/* Quick switcher between the 3 starter-island games */}
      <nav
        aria-label={t("activities.switcherLabel")}
        className="flex flex-wrap gap-2"
      >
        {ACTIVITY_LIST.map((item) => {
          const active = item.id === activity.id;
          return (
            <Link
              key={item.id}
              href={`/activity/${item.id}`}
              aria-current={active ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full border-2 px-4 font-display text-sm font-bold transition-colors ${
                active
                  ? "border-adventure bg-adventure-soft text-adventure"
                  : "border-border-warm bg-surface text-ink-muted hover:bg-surface-sun hover:text-ink"
              }`}
            >
              {t(item.titleKey)}
            </Link>
          );
        })}
      </nav>

      <ActivityRunner activityId={activity.id} />
    </>
  );
}
