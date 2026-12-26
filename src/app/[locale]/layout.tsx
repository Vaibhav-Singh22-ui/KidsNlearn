import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { AppHeader } from "@/components/ui/AppHeader";
import { AppFooter } from "@/components/ui/AppFooter";
import { MobileBottomNav } from "@/components/ui/MobileBottomNav";
import "../globals.css";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const t = await getTranslations({ locale: safeLocale, namespace: "metadata" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const tCommon = await getTranslations({ locale, namespace: "common" });

  return (
    <html lang={locale}>
      <body className="storybook-sky-bg flex min-h-dvh flex-col text-ink antialiased">
        <NextIntlClientProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-adventure focus:px-4 focus:py-3 focus:font-display focus:text-sm focus:font-bold focus:text-white"
          >
            {tCommon("skipToMain")}
          </a>
          <AppHeader />
          <main
            id="main-content"
            className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-7 px-4 py-5 sm:px-6 sm:py-8"
          >
            {children}
          </main>
          <AppFooter />
          <MobileBottomNav />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
