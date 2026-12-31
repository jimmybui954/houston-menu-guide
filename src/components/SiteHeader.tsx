import { Link } from "@tanstack/react-router";
import { Contrast, Languages } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useI18n } from "@/context/preferences";
import { LANGUAGES, LANGUAGE_NAMES, isLang } from "@/data/translations";

const navLinkClass =
  "inline-flex min-h-11 items-center rounded-md px-3 text-base font-semibold text-foreground hover:bg-accent hover:text-accent-foreground";
const navActiveClass = "underline decoration-2 underline-offset-8";

export function SiteHeader() {
  const { t, lang, setLang, highContrast, setHighContrast } = useI18n();

  return (
    <header className="top-0 z-40 border-b-2 border-foreground/20 bg-background lg:sticky">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center font-display text-xl font-semibold text-foreground"
        >
          {t("appName")}
        </Link>

        <nav aria-label={t("nav.main")} className="order-3 w-full lg:order-none lg:w-auto">
          <ul className="flex flex-wrap gap-1">
            <li>
              <Link
                to="/"
                className={navLinkClass}
                activeOptions={{ exact: true }}
                activeProps={{ className: navActiveClass }}
              >
                {t("nav.directory")}
              </Link>
            </li>
            <li>
              <Link to="/submit" className={navLinkClass} activeProps={{ className: navActiveClass }}>
                {t("nav.submit")}
              </Link>
            </li>
            <li>
              <Link
                to="/accessibility"
                className={navLinkClass}
                activeProps={{ className: navActiveClass }}
              >
                {t("nav.accessibility")}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="ml-auto flex flex-wrap items-center gap-2">
          <Select
            value={lang}
            onValueChange={(value) => {
              if (isLang(value)) setLang(value);
            }}
          >
            <SelectTrigger aria-label={t("lang.label")} className="w-44">
              <span className="flex items-center gap-2">
                <Languages className="size-4 shrink-0" aria-hidden="true" />
                <SelectValue />
              </span>
            </SelectTrigger>
            <SelectContent>
              {LANGUAGES.map((code) => (
                <SelectItem key={code} value={code} lang={code}>
                  {LANGUAGE_NAMES[code]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            type="button"
            variant={highContrast ? "default" : "outline"}
            aria-pressed={highContrast}
            onClick={() => setHighContrast(!highContrast)}
          >
            <Contrast aria-hidden="true" />
            {t("contrast.label")}
          </Button>
        </div>
      </div>
    </header>
  );
}
