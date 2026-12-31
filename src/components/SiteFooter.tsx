import { Link } from "@tanstack/react-router";
import { CircleCheck } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import { FieldError } from "@/components/FormField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/context/preferences";
import type { TKey } from "@/data/translations";
import { STORAGE_KEYS, writeStorage } from "@/utils/safeStorage";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function NewsletterSignup() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [errorKey, setErrorKey] = useState<TKey | null>(null);
  const [confirmedEmail, setConfirmedEmail] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    const problem: TKey | null =
      trimmed === "" ? "news.errEmpty" : EMAIL_PATTERN.test(trimmed) ? null : "news.errInvalid";
    setErrorKey(problem);
    if (problem !== null) {
      setConfirmedEmail(null);
      inputRef.current?.focus();
      return;
    }
    // No email service is connected yet: the address is only remembered in this browser.
    writeStorage(STORAGE_KEYS.newsletter, trimmed);
    setConfirmedEmail(trimmed);
    setEmail("");
  }

  return (
    <section aria-labelledby="newsletter-heading" className="max-w-xl">
      <h2 id="newsletter-heading" className="text-2xl font-semibold">
        {t("news.heading")}
      </h2>
      <p className="mt-2 text-base">{t("news.intro")}</p>
      <form noValidate onSubmit={handleSubmit} className="mt-4 grid gap-2">
        <Label htmlFor="newsletter-email" className="text-base font-semibold">
          {t("news.email")}
        </Label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            ref={inputRef}
            id="newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-required="true"
            aria-invalid={errorKey !== null}
            aria-describedby={
              errorKey !== null ? "newsletter-privacy newsletter-error" : "newsletter-privacy"
            }
            className="sm:flex-1"
          />
          <Button type="submit">{t("news.submit")}</Button>
        </div>
        <FieldError id="newsletter-error" message={errorKey !== null ? t(errorKey) : null} />
        <p id="newsletter-privacy" className="text-base text-muted-foreground">
          {t("news.privacy")}
        </p>
        <p role="status" aria-live="polite" className="text-base font-semibold">
          {confirmedEmail !== null ? (
            <span className="flex items-start gap-1.5">
              <CircleCheck className="mt-1 size-4 shrink-0" aria-hidden="true" />
              {t("news.success", { email: confirmedEmail })}
            </span>
          ) : null}
        </p>
      </form>
    </section>
  );
}

const footerLinkClass = "text-link inline-flex min-h-11 items-center";

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="mt-16 border-t-2 border-foreground/20 bg-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_auto]">
        <NewsletterSignup />
        <div className="grid content-start gap-3">
          <nav aria-label={t("footer.nav")}>
            <ul className="flex flex-wrap gap-x-6 lg:flex-col">
              <li>
                <Link to="/" className={footerLinkClass}>
                  {t("nav.directory")}
                </Link>
              </li>
              <li>
                <Link to="/submit" className={footerLinkClass}>
                  {t("nav.submit")}
                </Link>
              </li>
              <li>
                <Link to="/accessibility" className={footerLinkClass}>
                  {t("nav.accessibility")}
                </Link>
              </li>
            </ul>
          </nav>
          <p className="max-w-xs text-base text-muted-foreground">{t("footer.note")}</p>
        </div>
      </div>
    </footer>
  );
}
