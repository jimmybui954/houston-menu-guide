import { Pause, Play, Square, StepForward } from "lucide-react";
import { useEffect, useMemo, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/context/preferences";
import type { RestaurantMenu } from "@/data/houstonMenus";
import { LANGUAGE_NAMES, SPEECH_LANG, localize } from "@/data/translations";
import { useSpeech } from "@/hooks/useSpeech";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/utils/menuFormat";

interface ControlProps {
  label: string;
  icon: ReactNode;
  enabled: boolean;
  primary?: boolean;
  onActivate: () => void;
}

/** Stays focusable while unavailable (aria-disabled) so keyboard focus is never dropped. */
function Control({ label, icon, enabled, primary = false, onActivate }: ControlProps) {
  return (
    <Button
      type="button"
      variant={primary ? "default" : "outline"}
      aria-disabled={!enabled}
      className={cn(!enabled && "cursor-not-allowed opacity-60")}
      onClick={() => {
        if (enabled) onActivate();
      }}
    >
      {icon}
      {label}
    </Button>
  );
}

export function ReadAloudToolbar({ restaurant }: { restaurant: RestaurantMenu }) {
  const { t, lang } = useI18n();
  const { supported, status, voiceMissing, play, pause, resume, stop } = useSpeech();

  const lines = useMemo(() => {
    const spoken: string[] = [restaurant.name];
    for (const category of restaurant.categories) {
      spoken.push(localize(category.name, lang));
      for (const item of category.items) {
        const tags = item.dietaryTags.map((tag) => t(`diet.${tag}`)).join(", ");
        spoken.push(
          [
            localize(item.name, lang),
            localize(item.description, lang),
            formatPrice(item.price, lang),
            tags,
          ]
            .filter((part) => part !== "")
            .join(". "),
        );
      }
    }
    return spoken;
  }, [restaurant, lang, t]);

  // Switching language (or restaurant) stops any reading in the old language.
  useEffect(() => {
    stop("idle");
  }, [lang, restaurant.id, stop]);

  return (
    <section
      aria-labelledby="read-aloud-heading"
      className="rounded-lg border-2 border-foreground/20 bg-card p-4"
    >
      <h2 id="read-aloud-heading" className="text-xl font-semibold">
        {t("speech.heading")}
      </h2>

      {supported === false ? (
        <p className="mt-2 text-base">{t("speech.unsupported")}</p>
      ) : (
        <div role="group" aria-labelledby="read-aloud-heading" className="mt-3 flex flex-wrap gap-2">
          <Control
            label={t("speech.play")}
            icon={<Play aria-hidden="true" />}
            enabled
            primary
            onActivate={() => play(lines, SPEECH_LANG[lang])}
          />
          <Control
            label={t("speech.pause")}
            icon={<Pause aria-hidden="true" />}
            enabled={status === "playing"}
            onActivate={pause}
          />
          <Control
            label={t("speech.resume")}
            icon={<StepForward aria-hidden="true" />}
            enabled={status === "paused"}
            onActivate={resume}
          />
          <Control
            label={t("speech.stop")}
            icon={<Square aria-hidden="true" />}
            enabled={status === "playing" || status === "paused"}
            onActivate={() => stop()}
          />
        </div>
      )}

      <p role="status" aria-live="polite" className="mt-3 text-base text-muted-foreground">
        {supported === false ? "" : t(`speech.${status}`)}
        {supported !== false && voiceMissing && status !== "idle"
          ? ` ${t("speech.noVoice", { language: LANGUAGE_NAMES[lang] })}`
          : ""}
      </p>
    </section>
  );
}
