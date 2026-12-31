import { createFileRoute } from "@tanstack/react-router";

import { useI18n } from "@/context/preferences";
import type { TKey } from "@/data/translations";

export const Route = createFileRoute("/accessibility")({
  head: () => ({
    meta: [
      { title: "Accessibility — Houston Menu Directory" },
      {
        name: "description",
        content:
          "How Houston Menu Directory supports keyboards, screen readers, high contrast, five languages and read-aloud menus.",
      },
      { property: "og:title", content: "Accessibility — Houston Menu Directory" },
      {
        property: "og:description",
        content:
          "How Houston Menu Directory supports keyboards, screen readers, high contrast, five languages and read-aloud menus.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AccessibilityPage,
});

const FEATURES: TKey[] = [
  "a11y.f1",
  "a11y.f2",
  "a11y.f3",
  "a11y.f4",
  "a11y.f5",
  "a11y.f6",
  "a11y.f7",
];
const KEYBOARD: TKey[] = ["a11y.k1", "a11y.k2", "a11y.k3"];

function AccessibilityPage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-4xl font-semibold sm:text-5xl">{t("a11y.title")}</h1>
      <p className="mt-4 text-lg">{t("a11y.intro")}</p>

      <section aria-labelledby="a11y-features" className="mt-10">
        <h2 id="a11y-features" className="text-2xl font-semibold">
          {t("a11y.featuresHeading")}
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-lg">
          {FEATURES.map((key) => (
            <li key={key}>{t(key)}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="a11y-keyboard" className="mt-10">
        <h2 id="a11y-keyboard" className="text-2xl font-semibold">
          {t("a11y.keyboardHeading")}
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-lg">
          {KEYBOARD.map((key) => (
            <li key={key}>{t(key)}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="a11y-feedback" className="mt-10">
        <h2 id="a11y-feedback" className="text-2xl font-semibold">
          {t("a11y.feedbackHeading")}
        </h2>
        <p className="mt-3 text-lg">{t("a11y.feedback")}</p>
      </section>
    </div>
  );
}
