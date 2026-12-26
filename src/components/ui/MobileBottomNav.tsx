"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export function MobileBottomNav() {
  const tNav = useTranslations("nav");
  const pathname = usePathname();

  // Keep Parent Zone visually calm and distinct from the kids navigation bar.
  if (pathname.startsWith("/parent")) {
    return null;
  }

  const tabs = [
    {
      href: "/",
      label: tNav("home"),
      active: pathname === "/",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 10v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9" />
        </svg>
      ),
    },
    {
      href: "/world",
      label: tNav("world"),
      active: pathname.startsWith("/world"),
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z" />
          <path d="M9 4v14M15 6v14" />
        </svg>
      ),
    },
    {
      href: "/activity",
      label: tNav("activity"),
      active: pathname.startsWith("/activity"),
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="6 4 20 12 6 20 6 4" fill="currentColor" opacity="0.2" />
          <polygon points="6 4 20 12 6 20 6 4" />
        </svg>
      ),
    },
    {
      href: "/stories",
      label: tNav("stories"),
      active: pathname.startsWith("/stories"),
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5v-13z" />
          <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5v-13z" />
        </svg>
      ),
    },
    {
      href: "/about",
      label: tNav("about"),
      active: pathname.startsWith("/about"),
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.8-2.5 2.2-2.5 4" />
          <circle cx="12" cy="17" r="0.8" fill="currentColor" />
        </svg>
      ),
    },
  ] as const;

  return (
    <nav
      aria-label={tNav("primaryLabel")}
      className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-border-warm bg-surface/98 px-2 pt-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(43,33,24,0.06)] lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5 gap-1">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={tab.active ? "page" : undefined}
            className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1 text-center transition-colors ${
              tab.active
                ? "bg-adventure-soft text-adventure"
                : "text-ink-muted hover:bg-surface-sun hover:text-ink"
            }`}
          >
            {tab.icon}
            <span className="truncate font-display text-[11px] font-bold leading-tight">
              {tab.label}
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
