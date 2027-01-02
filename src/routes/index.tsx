import { Link, createFileRoute } from "@tanstack/react-router";
import { MapPin, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { DietaryTagToggles } from "@/components/DietaryTags";
import { SampleBadge } from "@/components/SampleBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useI18n } from "@/context/preferences";
import { houstonMenus, type DietaryTag } from "@/data/houstonMenus";
import { localize, type TKey } from "@/data/translations";
import { filterRestaurants, parseTags } from "@/utils/menuFilters";

interface DirectorySearch {
  q?: string;
  state?: string;
  city?: string;
  hood?: string;
  diet?: string;
}

const SEARCH_KEYS = ["q", "state", "city", "hood", "diet"] as const;
const DEFAULT_STATE = "TX";
const DEFAULT_CITY = "Houston";
const ALL = "all";

const STATE_NAME_KEYS: Record<string, TKey> = { TX: "state.TX" };

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): DirectorySearch => {
    const result: DirectorySearch = {};
    for (const key of SEARCH_KEYS) {
      const value = search[key];
      if (typeof value === "string" && value !== "") result[key] = value;
      else if (typeof value === "number") result[key] = String(value);
    }
    return result;
  },
  head: () => ({
    meta: [
      { title: "Houston Menu Directory — Accessible restaurant menus in Houston, TX" },
      {
        name: "description",
        content:
          "Browse Houston restaurant menus by neighborhood and dietary needs, in English, Spanish, Chinese, Vietnamese and Tagalog, with read-aloud.",
      },
      { property: "og:title", content: "Houston Menu Directory" },
      {
        property: "og:description",
        content:
          "Browse Houston restaurant menus by neighborhood and dietary needs, in five languages, with read-aloud.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DirectoryPage,
});

function unique(values: string[]): string[] {
  return Array.from(new Set(values));
}

function DirectoryPage() {
  const { t, lang } = useI18n();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const [query, setQuery] = useState(search.q ?? "");
  useEffect(() => {
    setQuery(search.q ?? "");
  }, [search.q]);

  const stateValue = search.state ?? DEFAULT_STATE;
  const cityValue = search.city ?? DEFAULT_CITY;
  const hoodValue = search.hood ?? ALL;
  const tags = parseTags(search.diet);

  function setParam(key: (typeof SEARCH_KEYS)[number], value: string | null) {
    void navigate({
      to: ".",
      search: (prev) => {
        const next: DirectorySearch = { ...prev };
        if (value === null || value === "") delete next[key];
        else next[key] = value;
        return next;
      },
      replace: true,
      resetScroll: false,
    });
  }

  function toggleTag(tag: DietaryTag) {
    const next = tags.includes(tag) ? tags.filter((value) => value !== tag) : [...tags, tag];
    setParam("diet", next.length > 0 ? next.join(",") : null);
  }

  function clearFilters() {
    setQuery("");
    void navigate({ to: ".", search: {}, replace: true, resetScroll: false });
  }

  const states = useMemo(() => unique(houstonMenus.map((restaurant) => restaurant.state)), []);
  const cities = useMemo(
    () =>
      unique(
        houstonMenus
          .filter((restaurant) => stateValue === ALL || restaurant.state === stateValue)
          .map((restaurant) => restaurant.city),
      ),
    [stateValue],
  );
  const hoods = useMemo(() => {
    const seen = new Map<string, string>();
    for (const restaurant of houstonMenus) {
      if (stateValue !== ALL && restaurant.state !== stateValue) continue;
      if (cityValue !== ALL && restaurant.city !== cityValue) continue;
      seen.set(restaurant.zip, restaurant.neighborhood);
    }
    return Array.from(seen, ([zip, neighborhood]) => ({ zip, neighborhood }));
  }, [stateValue, cityValue]);

  const results = useMemo(
    () =>
      filterRestaurants(
        houstonMenus,
        {
          state: stateValue === ALL ? null : stateValue,
          city: cityValue === ALL ? null : cityValue,
          zip: hoodValue === ALL ? null : hoodValue.replace(/^zip-/, ""),
          tags,
          query: search.q ?? "",
        },
        lang,
      ),
      const results = useMemo(
    () =>
      filterRestaurants(
        houstonMenus,
        {
          state: stateValue === ALL ? null : stateValue,
          city: cityValue === ALL ? null : cityValue,
          zip: hoodValue === ALL ? null : hoodValue.replace(/^zip-/, ""),
          tags,
          query: search.q ?? "",
        },
        lang,
      ).filter(({ restaurant }) => {
        const count =
          (restaurant as any).dishCount ??
          (Array.isArray((restaurant as any).menu) ? (restaurant as any).menu.length : 0);
        return count >= 40;
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [stateValue, cityValue, hoodValue, search.diet, search.q, lang],
  );
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [stateValue, cityValue, hoodValue, search.diet, search.q, lang],
  );

  const dishFilterActive = tags.length > 0 || (search.q ?? "") !== "";
  const stateLabel = (code: string) => {
    const key = STATE_NAME_KEYS[code];
    return key ? t(key) : code;
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="max-w-3xl text-4xl font-semibold sm:text-5xl">{t("home.title")}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{t("home.intro")}</p>

      <section
        aria-labelledby="filters-heading"
        className="mt-10 rounded-lg border-2 border-foreground/20 bg-card p-4 sm:p-6"
      >
        <h2 id="filters-heading" className="text-2xl font-semibold">
          {t("filters.heading")}
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="grid gap-1.5">
            <Label htmlFor="filter-state" className="text-base font-semibold">
              {t("filters.state")}
            </Label>
            <Select
              value={stateValue}
              onValueChange={(value) => setParam("state", value === DEFAULT_STATE ? null : value)}
            >
              <SelectTrigger id="filter-state">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>{t("filters.allStates")}</SelectItem>
                {states.map((code) => (
                  <SelectItem key={code} value={code}>
                    {stateLabel(code)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="filter-city" className="text-base font-semibold">
              {t("filters.city")}
            </Label>
            <Select
              value={cityValue}
              onValueChange={(value) => setParam("city", value === DEFAULT_CITY ? null : value)}
            >
              <SelectTrigger id="filter-city">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>{t("filters.allCities")}</SelectItem>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="filter-hood" className="text-base font-semibold">
              {t("filters.hood")}
            </Label>
            <Select
              value={hoodValue}
              onValueChange={(value) => setParam("hood", value === ALL ? null : value)}
            >
              <SelectTrigger id="filter-hood">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>{t("filters.allHoods")}</SelectItem>
                {hoods.map((hood) => (
                  <SelectItem key={hood.zip} value={`zip-${hood.zip}`}>
                    {hood.neighborhood} ({hood.zip})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="filter-search" className="text-base font-semibold">
              {t("filters.search")}
            </Label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="filter-search"
                type="search"
                value={query}
                autoComplete="off"
                onChange={(event) => {
                  setQuery(event.target.value);
                  setParam("q", event.target.value);
                }}
                className="pl-9"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-1.5">
          <p id="filter-diet-label" className="text-base font-semibold">
            {t("filters.diet")}
          </p>
          <DietaryTagToggles labelledBy="filter-diet-label" selected={tags} onToggle={toggleTag} />
        </div>

        <div className="mt-4">
          <Button type="button" variant="outline" onClick={clearFilters}>
            {t("filters.clear")}
          </Button>
        </div>
      </section>

      <section aria-labelledby="results-heading" className="mt-10">
        <h2 id="results-heading" className="text-2xl font-semibold">
          {t("results.heading")}
        </h2>
        <p role="status" aria-live="polite" className="mt-1 text-base text-muted-foreground">
          {results.length === 0
            ? t("results.none")
            : t(results.length === 1 ? "results.one" : "results.many", { count: results.length })}
        </p>

        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {results.map(({ restaurant, matchingItems }) => {
            const safeCategories = Array.isArray(restaurant.categories)
              ? restaurant.categories
              : new Array();
            const cover = safeCategories
              .flatMap((category: any) => (Array.isArray(category.items) ? category.items : new Array()))
              .find((item: any) => item.imageUrl !== null);
            const dishCount =
              (restaurant as any).dishCount ??
              safeCategories.reduce(
                (total: number, category: any) =>
                  total + (Array.isArray(category.items) ? category.items.length : 0),
                0,
              );
            return (
              <li
                key={restaurant.id}
                className="flex flex-col overflow-hidden rounded-lg border-2 border-foreground/20 bg-card"
              >
                {cover?.imageUrl ? (
                  <img
                    src={cover.imageUrl}
                    alt=""
                    width={960}
                    height={720}
                    className="h-48 w-full object-cover"
                  />
                ) : null}
                <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
                  {restaurant.isPlaceholder ? (
                    <div>
                      <SampleBadge />
                    </div>
                  ) : null}
                  <h3 className="text-2xl font-semibold">
                    <Link
                      to="/restaurants/$restaurantId"
                      params={{ restaurantId: restaurant.id }}
                      className="text-link inline-flex min-h-11 items-center"
                    >
                      {restaurant.name}
                    </Link>
                  </h3>
                  <p className="flex items-start gap-1.5 text-base">
                    <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
                    <span>
                      <span className="font-semibold">
                        {restaurant.neighborhood} · {restaurant.zip}
                      </span>
                      <br />
                      {restaurant.address}
                    </span>
                  </p>
                  <p className="text-base text-muted-foreground">
                    {t(dishCount === 1 ? "dishes.one" : "dishes.many", { count: dishCount })}
                  </p>
                  {dishFilterActive ? (
                    <div>
                      <p className="text-base font-semibold">{t("results.matchingDishes")}</p>
                      <ul className="mt-1 list-disc pl-5 text-base">
                        {matchingItems.slice(0, 5).map((item) => (
                          <li key={item.id}>{localize(item.name, lang)}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
