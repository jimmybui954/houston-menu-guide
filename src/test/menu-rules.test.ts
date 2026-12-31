import { describe, expect, it } from "vitest";

import { houstonMenus } from "@/data/houstonMenus";
import { LANGUAGES, localize, translate, translations } from "@/data/translations";
import { filterRestaurants } from "@/utils/menuFilters";
import { formatPrice } from "@/utils/menuFormat";
import { SAMPLE_IMPORT_JSON, parseRestaurantJson } from "@/utils/menuImport";

const NO_FILTERS = { state: "TX", city: "Houston", zip: null, tags: [], query: "" };

describe("sample data", () => {
  it("has 4 Houston placeholder restaurants in the four launch ZIP codes", () => {
    expect(houstonMenus.map((r) => r.zip).sort()).toEqual(["77002", "77006", "77008", "77036"]);
    for (const restaurant of houstonMenus) {
      expect(restaurant.isPlaceholder).toBe(true);
      expect(restaurant.city).toBe("Houston");
      expect(restaurant.state).toBe("TX");
    }
  });
});

describe("prices", () => {
  it('renders "Price not listed" when the price is null', () => {
    expect(formatPrice(null, "en")).toBe("Price not listed");
    expect(formatPrice(null, "es")).toBe("Precio no indicado");
  });

  it("renders a number as US dollars", () => {
    expect(formatPrice(12.5, "en")).toBe("$12.50");
  });
});

describe("translations", () => {
  it("falls back to English when a dish translation is blank or missing", () => {
    expect(localize({ en: "Beef Phở", es: "  " }, "es")).toBe("Beef Phở");
    expect(localize({ en: "Beef Phở" }, "vi")).toBe("Beef Phở");
    expect(localize({ en: "Beef Phở", vi: "Phở bò" }, "vi")).toBe("Phở bò");
  });

  it("has non-empty text for every UI label in all five languages", () => {
    expect(LANGUAGES).toEqual(["en", "es", "zh-CN", "vi", "tl"]);
    for (const lang of LANGUAGES) {
      for (const [key, value] of Object.entries(translations[lang])) {
        expect(value.trim(), `${lang} ${key}`).not.toBe("");
      }
    }
  });

  it("fills placeholders", () => {
    expect(translate("en", "results.many", { count: 4 })).toBe("4 restaurants shown");
  });
});

describe("directory filters", () => {
  it("shows all four restaurants for Houston, TX by default", () => {
    expect(filterRestaurants(houstonMenus, NO_FILTERS, "en")).toHaveLength(4);
  });

  it("filters by ZIP", () => {
    const results = filterRestaurants(houstonMenus, { ...NO_FILTERS, zip: "77006" }, "en");
    expect(results.map((r) => r.restaurant.neighborhood)).toEqual(["Montrose"]);
  });

  it("keeps only dishes that carry every selected dietary tag", () => {
    const results = filterRestaurants(
      houstonMenus,
      { ...NO_FILTERS, tags: ["vegan", "halal"] },
      "en",
    );
    expect(results).toHaveLength(1);
    expect(results[0]?.matchingItems.map((item) => item.id)).toEqual(["chickpea-shawarma-bowl"]);
  });

  it("searches dish names in the active language and restaurant names", () => {
    const byDish = filterRestaurants(houstonMenus, { ...NO_FILTERS, query: "phở bò" }, "vi");
    expect(byDish.map((r) => r.restaurant.id)).toEqual(["midtown-saigon-cafe"]);
    const byName = filterRestaurants(houstonMenus, { ...NO_FILTERS, query: "golden" }, "en");
    expect(byName.map((r) => r.restaurant.id)).toEqual(["golden-lantern-noodle-house"]);
  });
});

describe("JSON importer", () => {
  it("accepts the sample JSON and keeps null prices", () => {
    const result = parseRestaurantJson(SAMPLE_IMPORT_JSON, []);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const items = result.restaurants[0]?.categories[0]?.items ?? [];
    expect(items[0]?.price).toBe(14.5);
    expect(items[1]?.price).toBeNull();
    expect(items[1]?.name).toEqual({ en: "Seasonal Vegetable Plate" });
  });

  it("rejects text that is not JSON", () => {
    expect(parseRestaurantJson("{ nope", [])).toEqual({
      ok: false,
      errors: [{ code: "syntax", path: "" }],
    });
  });

  it("rejects restaurants outside Houston, TX", () => {
    const dallas = { ...(JSON.parse(SAMPLE_IMPORT_JSON) as object), city: "Dallas" };
    const result = parseRestaurantJson(JSON.stringify(dallas), []);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors[0]?.code).toBe("city");
  });

  it("rejects an id that is already in use", () => {
    const result = parseRestaurantJson(SAMPLE_IMPORT_JSON, ["eado-sample-kitchen"]);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors[0]?.code).toBe("duplicate");
  });

  it("reports missing fields with their path", () => {
    const broken = JSON.parse(SAMPLE_IMPORT_JSON) as Record<string, unknown>;
    delete broken["zip"];
    const result = parseRestaurantJson(JSON.stringify(broken), []);
    expect(result).toEqual({ ok: false, errors: [{ code: "field", path: "#1 zip" }] });
  });
});
