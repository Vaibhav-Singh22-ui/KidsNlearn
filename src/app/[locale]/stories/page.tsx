import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { StoryCornerClient } from "@/components/stories/StoryCornerClient";

type StoriesPageProps = {
  params: Promise<{ locale: string }>;
};

export default function StoriesPage({ params }: StoriesPageProps) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations("stories");

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
          {t("title")}
        </h1>
        <span className="inline-flex rounded-full bg-sky-soft px-3.5 py-1 font-display text-xs font-extrabold text-sky">
          {t("eyebrow")}
        </span>
      </header>

      <StoryCornerClient />
    </>
  );
}
