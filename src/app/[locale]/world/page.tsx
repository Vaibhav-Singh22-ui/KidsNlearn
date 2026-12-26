import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { StarterIslandMap } from "@/components/world/StarterIslandMap";

type WorldPageProps = {
  params: Promise<{ locale: string }>;
};

export default function WorldPage({ params }: WorldPageProps) {
  const { locale } = use(params);
  setRequestLocale(locale);

  const t = useTranslations("world");

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
          {t("title")}
        </h1>
        <Link
          href="/about"
          className="btn-tactile-cream inline-flex min-h-11 shrink-0 items-center justify-center rounded-full px-5 font-display text-sm font-bold"
        >
          {t("learnHow")}
        </Link>
      </header>

      <StarterIslandMap />
    </>
  );
}
