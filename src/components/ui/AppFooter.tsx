import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function AppFooter() {
  const t = useTranslations("footer");

  return (
    <footer className="mt-10 border-t-2 border-border-warm bg-surface/75 pb-20 lg:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:px-6">
        <p className="font-medium">{t("tagline")}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            href="/world"
            className="inline-flex min-h-10 items-center font-display font-bold text-ink hover:text-adventure"
          >
            {t("worldLink")}
          </Link>
          <Link
            href="/stories"
            className="inline-flex min-h-10 items-center font-display font-bold text-ink hover:text-adventure"
          >
            {t("storiesLink")}
          </Link>
          <Link
            href="/about"
            className="inline-flex min-h-10 items-center font-display font-bold text-ink hover:text-adventure"
          >
            {t("aboutLink")}
          </Link>
          <Link
            href="/parent"
            className="inline-flex min-h-10 items-center font-display font-bold text-sky hover:underline"
          >
            {t("parentLink")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
