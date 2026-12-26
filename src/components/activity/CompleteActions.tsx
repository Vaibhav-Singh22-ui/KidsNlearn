"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { isActivityId } from "@/domain/activities";

export function CompleteActions() {
  const params = useSearchParams();
  const t = useTranslations("complete");
  const raw = params.get("activity") ?? "picture-match";
  const activityId = isActivityId(raw) ? raw : "picture-match";

  return (
    <div className="mt-2 flex w-full max-w-2xl flex-col gap-3 sm:flex-row sm:justify-center">
      <Link
        href={`/activity/${activityId}`}
        className="btn-tactile-orange inline-flex min-h-15 flex-1 items-center justify-center rounded-full px-7 font-display text-lg font-extrabold"
      >
        {t("replay")}
      </Link>
      <Link
        href="/world"
        className="btn-tactile-sky inline-flex min-h-15 flex-1 items-center justify-center rounded-full px-7 font-display text-lg font-extrabold"
      >
        {t("returnWorld")}
      </Link>
      <Link
        href="/stories"
        className="btn-tactile-cream inline-flex min-h-15 flex-1 items-center justify-center rounded-full px-7 font-display text-lg font-extrabold"
      >
        {t("visitStories")}
      </Link>
    </div>
  );
}
