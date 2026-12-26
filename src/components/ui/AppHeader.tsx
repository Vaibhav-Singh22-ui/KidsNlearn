"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { BrandMark } from "./BrandMark";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ExitBoundary } from "./ExitBoundary";

export function AppHeader() {
  const tCommon = useTranslations("common");
  const tNav = useTranslations("nav");
  const pathname = usePathname();
  const isParentZone = pathname.startsWith("/parent");

  const navItems = [
    { href: "/world", label: tNav("world"), active: pathname.startsWith("/world") },
    {
      href: "/activity",
      label: tNav("activity"),
      active: pathname.startsWith("/activity"),
    },
    {
      href: "/stories",
      label: tNav("stories"),
      active: pathname.startsWith("/stories"),
    },
    { href: "/about", label: tNav("about"), active: pathname.startsWith("/about") },
  ] as const;

  return (
    <header
      className={`sticky top-0 z-30 border-b-2 transition-colors ${
        isParentZone
          ? "border-border-parent bg-parent-bg/95 backdrop-blur-xs"
          : "border-border-warm bg-cream/95 backdrop-blur-xs"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
        <Link
          href="/"
          aria-label={tNav("homeAria")}
          className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-2xl pr-1"
        >
          <BrandMark />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-extrabold tracking-tight text-ink sm:text-xl">
              {tCommon("appName")}
            </span>
            <span className="hidden text-xs font-semibold text-ink-muted sm:block">
              {tCommon("betaTag")}
            </span>
          </span>
        </Link>

        {!isParentZone ? (
          <nav
            aria-label={tNav("primaryLabel")}
            className="hidden items-center gap-1.5 lg:flex"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-4 font-display text-sm font-bold transition-colors ${
                  item.active
                    ? "bg-adventure-soft text-adventure"
                    : "text-ink hover:bg-surface-sun"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        ) : null}

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher compact />
          {!isParentZone ? (
            <Link
              href="/parent"
              className="hidden min-h-11 shrink-0 items-center justify-center rounded-xl border border-border-parent bg-parent-bg px-3.5 font-display text-sm font-bold text-parent-ink transition-colors hover:bg-white sm:inline-flex"
            >
              {tNav("parents")}
            </Link>
          ) : null}
          <span
            className={`ml-0.5 border-l pl-1.5 sm:pl-2 ${
              isParentZone ? "border-border-parent" : "border-border-warm"
            }`}
          >
            <ExitBoundary parentMode={isParentZone} />
          </span>
        </div>
      </div>
    </header>
  );
}
