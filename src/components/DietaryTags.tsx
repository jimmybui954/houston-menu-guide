import { Check } from "lucide-react";

import { useI18n } from "@/context/preferences";
import { DIETARY_TAGS, type DietaryTag } from "@/data/houstonMenus";
import { cn } from "@/lib/utils";

function formatTagFallback(tag: string): string {
  return String(tag || "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function getSafeDietLabel(t: (key: any) => string, tag: string): string {
  try {
    const key = `diet.${String(tag).toLowerCase().replace(/\s+/g, "-")}`;
    const result = t(key);
    if (typeof result === "string" && result.trim() !== "" && !result.startsWith("diet.")) {
      return result;
    }
  } catch {
    // Fall back to formatted tag text if translation key is missing
  }
  return formatTagFallback(tag);
}

/** Read-only list of a dish's dietary tags. */
export function DietaryTagList({ tags }: { tags: DietaryTag[] }) {
  const { t } = useI18n();
  const safeTags = Array.isArray(tags) ? tags : new Array();
  if (safeTags.length === 0) return null;

  let listLabel = "Dietary tags";
  try {
    const translatedListLabel = t("diet.listLabel");
    if (typeof translatedListLabel === "string" && translatedListLabel.trim() !== "") {
      listLabel = translatedListLabel;
    }
  } catch {}

  return (
    <ul aria-label={listLabel} className="flex flex-wrap gap-1.5">
      {safeTags.map((tag, idx) => (
        <li
          key={`${tag}-${idx}`}
          className="rounded-md border border-foreground/40 bg-secondary px-2 py-0.5 text-sm font-semibold text-secondary-foreground"
        >
          {getSafeDietLabel(t, tag)}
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
  const safeList = Array.isArray(DIETARY_TAGS) ? DIETARY_TAGS : new Array();

  return (
    <div role="group" aria-labelledby={labelledBy} className="flex flex-wrap gap-2">
      {safeList.map((tag) => {
        const pressed = Array.isArray(selected) && selected.includes(tag);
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
            {getSafeDietLabel(t, tag)}
          </button>
        );
      })}
    </div>
  );
}
