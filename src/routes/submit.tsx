import { createFileRoute } from "@tanstack/react-router";
import { CircleAlert, CircleCheck, ImageOff, Plus, Trash2 } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";

import { DietaryTagToggles } from "@/components/DietaryTags";
import { FieldError, FieldLabel, TextField } from "@/components/FormField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/context/preferences";
import {
  houstonMenus,
  type DietaryTag,
  type MenuCategory,
  type RestaurantMenu,
} from "@/data/houstonMenus";
import type { TKey } from "@/data/translations";
import { formatDate } from "@/utils/menuFormat";
import { SAMPLE_IMPORT_JSON, parseRestaurantJson, type ImportError } from "@/utils/menuImport";
import { loadQueue, saveQueue, slugify, type QueueEntry } from "@/utils/reviewQueue";

export const Route = createFileRoute("/submit")({
  head: () => ({
    meta: [
      { title: "Submit a menu — Houston Menu Directory" },
      {
        name: "description",
        content:
          "Add a Houston restaurant menu for review: type dishes from a menu photo or paste verified menu JSON.",
      },
      { property: "og:title", content: "Submit a menu — Houston Menu Directory" },
      {
        property: "og:description",
        content:
          "Add a Houston restaurant menu for review: type dishes from a menu photo or paste verified menu JSON.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SubmitPage,
});

interface DishDraft {
  key: number;
  category: string;
  name: string;
  description: string;
  price: string;
  tags: DietaryTag[];
}

interface RestaurantDraft {
  name: string;
  neighborhood: string;
  zip: string;
  address: string;
  phone: string;
}

const EMPTY_RESTAURANT: RestaurantDraft = {
  name: "",
  neighborhood: "",
  zip: "",
  address: "",
  phone: "",
};
const PRICE_PATTERN = /^\d+(\.\d{1,2})?$/;

function emptyDish(key: number): DishDraft {
  return { key, category: "", name: "", description: "", price: "", tags: [] };
}

/** Turns the form into a RestaurantMenu; dishes are grouped under the category names typed in. */
function buildRestaurant(draft: RestaurantDraft, dishes: DishDraft[]): RestaurantMenu {
  const categories: MenuCategory[] = [];
  dishes.forEach((dish, index) => {
    const categoryName = dish.category.trim();
    const categoryId = slugify(categoryName);
    let category = categories.find((entry) => entry.id === categoryId);
    if (!category) {
      category = { id: categoryId, name: { en: categoryName }, items: [] };
      categories.push(category);
    }
    const name = dish.name.trim();
    const description = dish.description.trim();
    category.items.push({
      id: `${slugify(name)}-${index + 1}`,
      name: { en: name },
      description: { en: description === "" ? name : description },
      price: dish.price.trim() === "" ? null : Number(dish.price.trim()),
      dietaryTags: dish.tags,
      imageUrl: null,
      imageAlt: null,
    });
  });

  const name = draft.name.trim();
  return {
    id: `${slugify(name)}-${Date.now().toString(36)}`,
    name,
    city: "Houston",
    state: "TX",
    neighborhood: draft.neighborhood.trim(),
    zip: draft.zip.trim(),
    address: draft.address.trim(),
    phone: draft.phone.trim(),
    openingHours: null,
    lastVerified: null,
    sourceUrl: null,
    isPlaceholder: false,
    categories,
  };
}

function SubmitPage() {
  const { t, lang } = useI18n();

  // --- Needs Verification queue (kept in this browser) ---
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [queueMessage, setQueueMessage] = useState("");
  const queueHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setQueue(loadQueue());
  }, []);

  function addToQueue(restaurants: RestaurantMenu[], source: QueueEntry["source"]) {
    const submittedAt = new Date().toISOString();
    const next = [
      ...queue,
      ...restaurants.map((restaurant) => ({ restaurant, submittedAt, source })),
    ];
    setQueue(next);
    saveQueue(next);
  }

  function removeFromQueue(entry: QueueEntry) {
    const next = queue.filter((candidate) => candidate.restaurant.id !== entry.restaurant.id);
    setQueue(next);
    saveQueue(next);
    setQueueMessage(t("queue.removed", { name: entry.restaurant.name }));
    queueHeadingRef.current?.focus();
  }

  // --- Photo reference ---
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (photoUrl !== null && typeof URL !== "undefined") URL.revokeObjectURL(photoUrl);
    };
  }, [photoUrl]);

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      setPhotoUrl(null);
      setPhotoError(false);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setPhotoUrl(null);
      setPhotoError(true);
      event.target.value = "";
      return;
    }
    setPhotoError(false);
    const canPreview = typeof URL !== "undefined" && typeof URL.createObjectURL === "function";
    setPhotoUrl(canPreview ? URL.createObjectURL(file) : null);
  }

  function clearPhoto() {
    setPhotoUrl(null);
    setPhotoError(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.focus();
    }
  }

  // --- Structured dish form ---
  const [draft, setDraft] = useState<RestaurantDraft>(EMPTY_RESTAURANT);
  const nextDishKey = useRef(2);
  const [dishes, setDishes] = useState<DishDraft[]>([emptyDish(1)]);
  const [errors, setErrors] = useState<Record<string, TKey>>({});
  const [formMessage, setFormMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const errorFor = (id: string): string | null => {
    const key = errors[id];
    return key ? t(key) : null;
  };

  function updateDraft(field: keyof RestaurantDraft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function updateDish(key: number, patch: Partial<Omit<DishDraft, "key">>) {
    setDishes((current) =>
      current.map((dish) => (dish.key === key ? { ...dish, ...patch } : dish)),
    );
  }

  function addDish() {
    const key = nextDishKey.current;
    nextDishKey.current += 1;
    setDishes((current) => [...current, emptyDish(key)]);
    // Move focus to the new dish once it has rendered.
    window.requestAnimationFrame(() => {
      document.getElementById(`dish-${key}-category`)?.focus();
    });
  }

  function removeDish(key: number) {
    setDishes((current) => current.filter((dish) => dish.key !== key));
    window.requestAnimationFrame(() => {
      document.getElementById("add-dish-button")?.focus();
    });
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found: Record<string, TKey> = {};
    if (draft.name.trim() === "") found["restaurant-name"] = "err.required";
    if (draft.neighborhood.trim() === "") found["restaurant-neighborhood"] = "err.required";
    if (!/^\d{5}$/.test(draft.zip.trim())) found["restaurant-zip"] = "err.zip";
    if (draft.address.trim() === "") found["restaurant-address"] = "err.required";
    for (const dish of dishes) {
      if (dish.category.trim() === "") found[`dish-${dish.key}-category`] = "err.required";
      if (dish.name.trim() === "") found[`dish-${dish.key}-name`] = "err.required";
      const price = dish.price.trim();
      if (price !== "" && !PRICE_PATTERN.test(price)) found[`dish-${dish.key}-price`] = "err.price";
    }

    setErrors(found);
    if (Object.keys(found).length > 0) {
      setFormMessage("");
      window.requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      });
      return;
    }

    const restaurant = buildRestaurant(draft, dishes);
    addToQueue([restaurant], "form");
    setFormMessage(t("form.saved", { name: restaurant.name }));
    setDraft(EMPTY_RESTAURANT);
    const key = nextDishKey.current;
    nextDishKey.current += 1;
    setDishes([emptyDish(key)]);
  }

  // --- Paste verified JSON ---
  const [jsonText, setJsonText] = useState("");
  const [jsonErrors, setJsonErrors] = useState<ImportError[]>([]);
  const [jsonMessage, setJsonMessage] = useState("");
  const jsonRef = useRef<HTMLTextAreaElement>(null);

  function describeImportError(error: ImportError): string {
    switch (error.code) {
      case "empty":
        return t("json.errEmpty");
      case "syntax":
        return t("json.errSyntax");
      case "city":
        return t("json.errCity", { path: error.path });
      case "duplicate":
        return t("json.errDuplicate", { path: error.path });
      case "field":
        return t("json.errField", { path: error.path });
    }
  }

  function handleJsonSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const existingIds = [
      ...houstonMenus.map((restaurant) => restaurant.id),
      ...queue.map((entry) => entry.restaurant.id),
    ];
    const result = parseRestaurantJson(jsonText, existingIds);
    if (!result.ok) {
      setJsonErrors(result.errors);
      setJsonMessage("");
      jsonRef.current?.focus();
      return;
    }
    addToQueue(result.restaurants, "json");
    setJsonErrors([]);
    setJsonMessage(
      t(result.restaurants.length === 1 ? "json.ok.one" : "json.ok.many", {
        count: result.restaurants.length,
      }),
    );
    setJsonText("");
  }

  const cardClass = "rounded-lg border-2 border-foreground/20 bg-card p-4 sm:p-5";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-4xl font-semibold sm:text-5xl">{t("submit.title")}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{t("submit.intro")}</p>

      <Tabs defaultValue="photo" className="mt-8">
        <TabsList aria-label={t("submit.tabsLabel")}>
          <TabsTrigger value="photo">{t("tab.photo")}</TabsTrigger>
          <TabsTrigger value="json">{t("tab.json")}</TabsTrigger>
        </TabsList>

        <TabsContent value="photo" className="mt-4">
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <section aria-labelledby="photo-heading" className={cardClass}>
              <h2 id="photo-heading" className="text-2xl font-semibold">
                {t("photo.heading")}
              </h2>
              <div className="mt-3 grid gap-1.5">
                <Label htmlFor="menu-photo" className="text-base font-semibold">
                  {t("photo.label")}
                </Label>
                <Input
                  ref={fileInputRef}
                  id="menu-photo"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  aria-invalid={photoError}
                  aria-describedby={photoError ? "menu-photo-help menu-photo-error" : "menu-photo-help"}
                  className="h-auto min-h-11 py-2 file:mr-3 file:min-h-7 file:cursor-pointer file:text-base file:font-semibold"
                />
                <p id="menu-photo-help" className="text-base text-muted-foreground">
                  {t("photo.help")}
                </p>
                <FieldError
                  id="menu-photo-error"
                  message={photoError ? t("photo.notImage") : null}
                />
              </div>

              <div className="mt-4">
                {photoUrl !== null ? (
                  <div className="grid gap-3">
                    <img
                      src={photoUrl}
                      alt={t("photo.previewAlt")}
                      className="max-h-[32rem] w-full rounded-md border-2 border-foreground/20 object-contain"
                    />
                    <div>
                      <Button type="button" variant="outline" onClick={clearPhoto}>
                        <Trash2 aria-hidden="true" />
                        {t("photo.remove")}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="flex min-h-40 items-center justify-center gap-2 rounded-md border-2 border-dashed border-input p-4 text-base text-muted-foreground">
                    <ImageOff className="size-5 shrink-0" aria-hidden="true" />
                    {t("photo.none")}
                  </p>
                )}
              </div>
            </section>

            <section aria-labelledby="form-heading" className={cardClass}>
              <h2 id="form-heading" className="text-2xl font-semibold">
                {t("form.heading")}
              </h2>
              <form ref={formRef} noValidate onSubmit={handleFormSubmit} className="mt-3 grid gap-4">
                <TextField
                  id="restaurant-name"
                  label={t("form.name")}
                  value={draft.name}
                  onChange={(value) => updateDraft("name", value)}
                  error={errorFor("restaurant-name")}
                  required
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField
                    id="restaurant-neighborhood"
                    label={t("form.hood")}
                    value={draft.neighborhood}
                    onChange={(value) => updateDraft("neighborhood", value)}
                    error={errorFor("restaurant-neighborhood")}
                    required
                  />
                  <TextField
                    id="restaurant-zip"
                    label={t("form.zip")}
                    value={draft.zip}
                    onChange={(value) => updateDraft("zip", value)}
                    error={errorFor("restaurant-zip")}
                    inputMode="numeric"
                    required
                  />
                </div>
                <TextField
                  id="restaurant-address"
                  label={t("form.address")}
                  value={draft.address}
                  onChange={(value) => updateDraft("address", value)}
                  error={errorFor("restaurant-address")}
                  required
                />
                <TextField
                  id="restaurant-phone"
                  label={t("form.phone")}
                  value={draft.phone}
                  onChange={(value) => updateDraft("phone", value)}
                  error={null}
                  type="tel"
                  inputMode="tel"
                  required={false}
                />

                {dishes.map((dish, index) => {
                  const number = index + 1;
                  const prefix = `dish-${dish.key}`;
                  return (
                    <fieldset
                      key={dish.key}
                      className="grid gap-4 rounded-md border-2 border-foreground/20 p-4"
                    >
                      <legend className="px-1 text-lg font-semibold">
                        {t("form.dish", { n: number })}
                      </legend>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <TextField
                          id={`${prefix}-category`}
                          label={t("form.category")}
                          value={dish.category}
                          onChange={(value) => updateDish(dish.key, { category: value })}
                          error={errorFor(`${prefix}-category`)}
                          required
                        />
                        <TextField
                          id={`${prefix}-name`}
                          label={t("form.dishName")}
                          value={dish.name}
                          onChange={(value) => updateDish(dish.key, { name: value })}
                          error={errorFor(`${prefix}-name`)}
                          required
                        />
                      </div>
                      <div className="grid gap-1.5">
                        <FieldLabel htmlFor={`${prefix}-description`} required={false}>
                          {t("form.dishDesc")}
                        </FieldLabel>
                        <Textarea
                          id={`${prefix}-description`}
                          value={dish.description}
                          onChange={(event) =>
                            updateDish(dish.key, { description: event.target.value })
                          }
                          rows={2}
                        />
                      </div>
                      <TextField
                        id={`${prefix}-price`}
                        label={t("form.price")}
                        value={dish.price}
                        onChange={(value) => updateDish(dish.key, { price: value })}
                        error={errorFor(`${prefix}-price`)}
                        help={t("form.priceHelp")}
                        inputMode="decimal"
                        required={false}
                      />
                      <div className="grid gap-1.5">
                        <p id={`${prefix}-tags-label`} className="text-base font-semibold">
                          {t("filters.diet")}{" "}
                          <span className="font-normal text-muted-foreground">
                            {t("form.optional")}
                          </span>
                        </p>
                        <DietaryTagToggles
                          labelledBy={`${prefix}-tags-label`}
                          selected={dish.tags}
                          onToggle={(tag) =>
                            updateDish(dish.key, {
                              tags: dish.tags.includes(tag)
                                ? dish.tags.filter((value) => value !== tag)
                                : [...dish.tags, tag],
                            })
                          }
                        />
                      </div>
                      {dishes.length > 1 ? (
                        <div>
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => removeDish(dish.key)}
                          >
                            <Trash2 aria-hidden="true" />
                            {t("form.removeDish", { n: number })}
                          </Button>
                        </div>
                      ) : null}
                    </fieldset>
                  );
                })}

                <div className="flex flex-wrap gap-3">
                  <Button id="add-dish-button" type="button" variant="outline" onClick={addDish}>
                    <Plus aria-hidden="true" />
                    {t("form.addDish")}
                  </Button>
                  <Button type="submit">{t("form.submit")}</Button>
                </div>

                {Object.keys(errors).length > 0 ? (
                  <p
                    role="alert"
                    className="flex items-start gap-1.5 text-base font-semibold text-destructive"
                  >
                    <CircleAlert className="mt-1 size-4 shrink-0" aria-hidden="true" />
                    {t("err.summary")}
                  </p>
                ) : null}
                <p role="status" aria-live="polite" className="text-base font-semibold">
                  {formMessage !== "" ? (
                    <span className="flex items-start gap-1.5">
                      <CircleCheck className="mt-1 size-4 shrink-0" aria-hidden="true" />
                      {formMessage}
                    </span>
                  ) : null}
                </p>
              </form>
            </section>
          </div>
        </TabsContent>

        <TabsContent value="json" className="mt-4">
          <section aria-labelledby="json-heading" className={cardClass}>
            <h2 id="json-heading" className="text-2xl font-semibold">
              {t("tab.json")}
            </h2>
            <form noValidate onSubmit={handleJsonSubmit} className="mt-3 grid gap-3">
              <div className="grid gap-1.5">
                <Label htmlFor="menu-json" className="text-base font-semibold">
                  {t("json.label")}
                </Label>
                <Textarea
                  ref={jsonRef}
                  id="menu-json"
                  value={jsonText}
                  onChange={(event) => setJsonText(event.target.value)}
                  rows={14}
                  spellCheck={false}
                  aria-invalid={jsonErrors.length > 0}
                  aria-describedby={
                    jsonErrors.length > 0 ? "menu-json-help menu-json-errors" : "menu-json-help"
                  }
                  className="font-mono"
                />
                <p id="menu-json-help" className="text-base text-muted-foreground">
                  {t("json.help")}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setJsonText(SAMPLE_IMPORT_JSON);
                    setJsonErrors([]);
                  }}
                >
                  {t("json.sample")}
                </Button>
                <Button type="submit">{t("json.submit")}</Button>
              </div>

              {jsonErrors.length > 0 ? (
                <div
                  id="menu-json-errors"
                  role="alert"
                  className="rounded-md border-2 border-destructive p-3 text-base text-destructive"
                >
                  <p className="flex items-start gap-1.5 font-semibold">
                    <CircleAlert className="mt-1 size-4 shrink-0" aria-hidden="true" />
                    {t("json.errHeading")}
                  </p>
                  <ul className="mt-1 list-disc pl-6">
                    {jsonErrors.map((error, index) => (
                      <li key={index}>{describeImportError(error)}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <p role="status" aria-live="polite" className="text-base font-semibold">
                {jsonMessage !== "" ? (
                  <span className="flex items-start gap-1.5">
                    <CircleCheck className="mt-1 size-4 shrink-0" aria-hidden="true" />
                    {jsonMessage}
                  </span>
                ) : null}
              </p>
            </form>
          </section>
        </TabsContent>
      </Tabs>

      <section aria-labelledby="queue-heading" className="mt-12">
        <h2
          id="queue-heading"
          ref={queueHeadingRef}
          tabIndex={-1}
          className="text-2xl font-semibold"
        >
          {t("queue.heading")}
        </h2>
        <p className="mt-1 text-base text-muted-foreground">{t("queue.storage")}</p>
        <p role="status" aria-live="polite" className="text-base font-semibold">
          {queueMessage}
        </p>

        {queue.length === 0 ? (
          <p className="mt-4 text-base">{t("queue.empty")}</p>
        ) : (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {queue.map((entry) => {
              const dishCount = entry.restaurant.categories.reduce(
                (total, category) => total + category.items.length,
                0,
              );
              return (
                <li key={entry.restaurant.id} className={cardClass}>
                  <h3 className="text-xl font-semibold">{entry.restaurant.name}</h3>
                  <p className="mt-1 text-base">
                    {entry.restaurant.neighborhood} · {entry.restaurant.zip}
                  </p>
                  <p className="text-base">{entry.restaurant.address}</p>
                  <p className="mt-1 text-base text-muted-foreground">
                    {t(dishCount === 1 ? "dishes.one" : "dishes.many", { count: dishCount })} ·{" "}
                    {t("queue.submitted", { date: formatDate(entry.submittedAt, lang) })}
                  </p>
                  <div className="mt-3">
                    <Button
                      type="button"
                      variant="outline"
                      aria-label={t("queue.remove", { name: entry.restaurant.name })}
                      onClick={() => removeFromQueue(entry)}
                    >
                      <Trash2 aria-hidden="true" />
                      {t("photo.remove").split(" ")[0]}
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
