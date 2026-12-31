import { CircleAlert } from "lucide-react";

import { useI18n } from "@/context/preferences";

/** Marks placeholder restaurants whose menu has not been verified. */
export function SampleBadge() {
  const { t } = useI18n();
  return (
    <p className="inline-flex items-center gap-1.5 rounded-md border border-notice-foreground/40 bg-notice px-2.5 py-1 text-sm font-semibold text-notice-foreground">
      <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
      {t("badge.sample")}
    </p>
  );
}
