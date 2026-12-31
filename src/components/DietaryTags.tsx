import { Check } from "lucide-react";

import { useI18n } from "@/context/preferences";
import { DIETARY_TAGS, type DietaryTag } from "@/data/houstonMenus";
import { cn } from "@/lib/utils";

/** Read-only list of a dish's dietary tags. */
export function DietaryTagList({ tags }: { tags: DietaryTag[] }) {
  const { t } = useI18n();
  if (tags.length === 0) return null;
  return (
    <ul aria-label={t("diet.listLabel")} className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-md border border-foreground/40 bg-secondary px-2 py-0.5 text-sm font-semibold text-secondary-foreground"
        >
          {t(`diet.${tag}`)}
        </li>
      ))}
    </ul>
  );
}

interface DietaryTagTogglesProps {
  /** id of the visible label for the group. */
  labelledBy: string;
  selected: DietaryTag[];
  onToggle: (tag: DietaryTag) => void;
}

/** Toggle buttons for choosing dietary tags; pressed state is shown with a check mark, not color alone. */
export function DietaryTagToggles({ labelledBy, selected, onToggle }: DietaryTagTogglesProps) {
  const { t } = useI18n();
  return (
    <div role="group" aria-labelledby={labelledBy} className="flex flex-wrap gap-2">
      {DIETARY_TAGS.map((tag) => {
        const pressed = selected.includes(tag);
        return (
          <button
            key={tag}
            type="button"
            aria-pressed={pressed}
            onClick={() => onToggle(tag)}
            className={cn(
              "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border-2 px-3 py-2 text-base font-semibold",
              pressed
                ? "border-primary bg-primary text-primary-foreground"
                : "border-input bg-card text-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            {pressed ? <Check className="size-4 shrink-0" aria-hidden="true" /> : null}
            {t(`diet.${tag}`)}
          </button>
        );
      })}
    </div>
  );
}
