import Image from "next/image";
import { Suspense, use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { MascotGuide } from "@/components/ui/MascotGuide";
import { CompleteActions } from "@/components/activity/CompleteActions";

type CompletePageProps = {
  params: Promise<{ locale: string }>;
};

export default function ActivityCompletePage({ params }: CompletePageProps) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations("complete");

  return (
    <section
      aria-labelledby="complete-heading"
      className="overflow-hidden rounded-4xl border-4 border-surface bg-surface shadow-[0_8px_0_#f1dec3]"
    >
      <div className="relative aspect-16/10 w-full bg-surface-sun md:aspect-21/9">
        <Image
          src="/images/activity-complete.jpg"
          alt={t("imageAlt")}
          fill
          priority
          sizes="(max-width: 1152px) 100vw, 1080px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col items-center gap-4 p-6 text-center sm:p-8">
        <MascotGuide
          mood="celebrating"
          alt={t("imageAlt")}
          size="md"
          className="-mt-14 sm:-mt-16"
        />

        <h1
          id="complete-heading"
          className="font-display text-3xl font-extrabold leading-tight text-ink sm:text-5xl"
        >
          {t("title")}
        </h1>

        <p className="max-w-lg font-display text-lg font-bold text-ink-muted">
          {t("subtitle")}
        </p>

        <Suspense fallback={null}>
          <CompleteActions />
        </Suspense>
      </div>
    </section>
  );
}
