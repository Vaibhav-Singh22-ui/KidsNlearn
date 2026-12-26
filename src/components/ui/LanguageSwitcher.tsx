"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("language");
  const currentLocale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleSwitch(nextLocale: AppLocale) {
    if (nextLocale === currentLocale) return;

    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  return (
    <div
      role="group"
      aria-label={t("label")}
      className="inline-flex shrink-0 items-center gap-1 rounded-full border-2 border-border-warm bg-surface p-1 shadow-[0_2px_0_#f1dec3]"
    >
      {routing.locales.map((locale) => {
        const isActive = locale === currentLocale;
        return (
          <button
            key={locale}
            type="button"
            disabled={isPending}
            aria-pressed={isActive}
            onClick={() => handleSwitch(locale)}
            className={`min-h-10 rounded-full font-display font-bold transition-colors ${
              compact ? "px-2.5 text-xs sm:px-3.5 sm:text-sm" : "px-3.5 text-sm sm:px-4"
            } ${
              isActive
                ? "bg-sky text-white shadow-[0_2px_0_#125c6d]"
                : "text-ink hover:bg-surface-sun"
            } disabled:cursor-wait disabled:opacity-70`}
          >
            {t(locale)}
          </button>
        );
      })}
    </div>
  );
}
