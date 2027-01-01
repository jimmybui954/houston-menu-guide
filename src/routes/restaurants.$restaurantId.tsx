import React, { useEffect, useMemo, useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { houstonMenus } from '../data/houstonMenus';

export const Route = createFileRoute('/restaurants/$restaurantId')({
  component: RestaurantDetailPage,
});

function getText(value: unknown, lang = 'en'): string {
  if (!value) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  if (typeof value === 'object') {
    const rec = value as Record<string, string>;
    return rec[lang] || rec.en || Object.values(rec)[0] || '';
  }
  return '';
}

function normalizeCategory(raw: string): string {
  const s = raw.toLowerCase();
  if (s.includes('app') || s.includes('starter') || s.includes('side')) return 'Appetizers';
  if (s.includes('drink') || s.includes('bev') || s.includes('tea') || s.includes('coffee')) return 'Drinks';
  if (s.includes('dessert') || s.includes('sweet')) return 'Desserts';
  return 'Entrees';
}

function formatFullAddress(r: any): string {
  const street = getText(r?.address || r?.street || r?.streetAddress, 'en').trim();
  const city = getText(r?.city, 'en').trim();
  const state = getText(r?.state, 'en').trim() || (city ? 'TX' : '');
  const zip = getText(r?.zip || r?.zipCode || r?.postalCode, 'en').trim();
  if (!street && !city && !state && !zip) return '';
  if (/\b\d{5}(?:-\d{4})?\b/.test(street)) return street;
  const csz = [city, [state, zip].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  if (!street) return csz;
  if (!csz) return street;
  if (city && street.toLowerCase().includes(city.toLowerCase())) {
    const tail = [state, zip].filter(Boolean).join(' ');
    return tail ? `${street}, ${tail}` : street;
  }
  return `${street}, ${csz}`;
}

function getDietaryTags(item: any): string[] {
  const tags = new Set<string>();
  const rawList = [
    ...(Array.isArray(item?.dietary) ? item.dietary : []),
    ...(Array.isArray(item?.tags) ? item.tags : []),
    ...(Array.isArray(item?.dietaryInfo) ? item.dietaryInfo : []),
  ];
  rawList.forEach((t: unknown) => {
    const label = getText(t, 'en').trim();
    if (label) tags.add(label);
  });
  if (item?.vegan || item?.isVegan) tags.add('Vegan');
  if (item?.vegetarian || item?.isVegetarian) tags.add('Vegetarian');
  if (item?.glutenFree || item?.isGlutenFree) tags.add('Gluten-Free');
  if (item?.keto || item?.isKeto) tags.add('Keto');
  if (item?.paleo || item?.isPaleo) tags.add('Paleo');
  if (item?.dairyFree || item?.isDairyFree) tags.add('Dairy-Free');
  if (item?.halal || item?.isHalal) tags.add('Halal');

  const text = `${getText(item?.name, 'en')} ${getText(item?.description, 'en')}`.toLowerCase();
  const hasMeat = /\b(beef|pork|chicken|steak|ribeye|brisket|bacon|ham|sausage|shrimp|crab|lobster|fish|salmon|tuna|duck|lamb|meatball|pepperoni|wings)\b/.test(text);
  const hasDairy = /\b(cheese|cream|butter|milk|egg|mayo|yogurt|paneer|queso)\b/.test(text);
  const hasGluten = /\b(bread|bun|noodle|pasta|flour|tortilla|dumpling|wonton|battered|breaded|crispy|fried|croissant|pancake|waffle|pita|naan|soy sauce)\b/.test(text);
  const hasCarb = /\b(rice|noodle|pasta|bread|bun|potato|fries|sugar|sweet|honey|syrup|cake|pie|tortilla|beans|corn)\b/.test(text);

  if (/\bvegan\b|\bplant[- ]based\b/.test(text) || (!hasMeat && !hasDairy && /\b(tofu|edamame|seaweed|avocado|vegetable|veggie|mushroom|bok choy|broccoli)\b/.test(text))) tags.add('Vegan');
  if (/\bvegetarian\b|\bveggie\b/.test(text) || (!hasMeat && /\b(tofu|cheese|egg|vegetable|veggie|mushroom|salad|paneer)\b/.test(text))) tags.add('Vegetarian');
  if (/\bgluten[- ]free\b|\bgf\b/.test(text) || (!hasGluten && /\b(grilled|steamed|sashimi|salad|rice bowl|steak)\b/.test(text))) tags.add('Gluten-Free');
  if (/\bketo\b|\blow[- ]carb\b|\bcauliflower rice\b/.test(text) || (hasMeat && !hasCarb && !hasGluten)) tags.add('Keto');
  if (/\bpaleo\b|\bwhole30\b/.test(text) || (hasMeat && !hasCarb && !hasDairy && !hasGluten)) tags.add('Paleo');
  if (/\bdairy[- ]free\b/.test(text)) tags.add('Dairy-Free');
  if (/\bhalal\b/.test(text)) tags.add('Halal');
  if (tags.has('Vegan')) tags.add('Vegetarian');
  return Array.from(tags);
}

function RestaurantDetailPage() {
  const { restaurantId } = Route.useParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [language, setLanguage] = useState('en');

  const restaurant = useMemo(() => {
    const list = Array.isArray(houstonMenus) ? houstonMenus : [];
    return list.find((r: any) => String(r?.id) === String(restaurantId) || String(r?.slug) === String(restaurantId));
  }, [restaurantId]);
  const [remoteMenu, setRemoteMenu] = useState<any[] | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(30);

  useEffect(() => {
    setRemoteMenu(null);
    setVisibleCount(30);
    if (!restaurantId) return;
    fetch(`/menus/${encodeURIComponent(restaurantId)}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.menu)) setRemoteMenu(data.menu);
      })
      .catch(() => {});
  }, [restaurantId]);

  const menuItems = useMemo(() => {
    if (!restaurant) return [];
    let raw: any[] = [];
    if (Array.isArray(remoteMenu)) raw = remoteMenu;
    else if (Array.isArray(restaurant.menu)) raw = restaurant.menu;
    else if (Array.isArray(restaurant.items)) raw = restaurant.items;
    else if (Array.isArray(restaurant.dishes)) raw = restaurant.dishes;
    else if (Array.isArray(restaurant.menuItems)) raw = restaurant.menuItems;
    else if (Array.isArray(restaurant.categories)) {
      raw = restaurant.categories.flatMap((c: any) => {
        const cn = getText(c?.name || c?.category || c?.title, 'en') || 'Entrees';
        const sub = Array.isArray(c?.items) ? c.items : Array.isArray(c?.dishes) ? c.dishes : Array.isArray(c?.menuItems) ? c.menuItems : [];
        return sub.map((d: any) => ({ ...d, category: d?.category || cn }));
      });
    } else if (Array.isArray(restaurant.sections)) {
      raw = restaurant.sections.flatMap((s: any) => {
        const sn = getText(s?.name || s?.title, 'en') || 'Entrees';
        const sub = Array.isArray(s?.items) ? s.items : Array.isArray(s?.dishes) ? s.dishes : [];
        return sub.map((d: any) => ({ ...d, category: d?.category || sn }));
      });
    }
    return raw.map((item: any, idx: number) => ({
      id: item?.id ? String(item.id) : `${restaurantId}-item-${idx}`,
      name: getText(item?.name || item?.title || item?.dishName, language) || `Menu Item ${idx + 1}`,
      description: getText(item?.description || item?.desc, language),
      category: normalizeCategory(getText(item?.category || item?.section, 'en') || 'Entrees'),
      price: typeof item?.price === 'number' ? `$${item.price.toFixed(2)}` : getText(item?.price, 'en') || 'Market Price',
      dietary: getDietaryTags(item),
    }));
  }, [restaurant, restaurantId, language, remoteMenu]);

  const categories = useMemo(() => {
    const base = ['All', 'Appetizers', 'Entrees', 'Drinks'];
    return menuItems.some((i) => i.category === 'Desserts') ? [...base, 'Desserts'] : base;
  }, [menuItems]);

  const filteredItems = useMemo(
    () => (selectedCategory === 'All' ? menuItems : menuItems.filter((i) => i.category === selectedCategory)),
    [menuItems, selectedCategory]
  );

  const relatedRestaurants = useMemo(() => {
    const list = Array.isArray(houstonMenus) ? houstonMenus : [];
    return list.filter((r: any) => String(r?.id) !== String(restaurantId)).slice(0, 4);
  }, [restaurantId]);

  if (!restaurant) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Restaurant Not Found</h1>
        <p className="mt-2 text-slate-600">No menu data found for &ldquo;{restaurantId}&rdquo;.</p>
        <Link to="/" className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white">Back to All Restaurants</Link>
      </main>
    );
  }

  const fullAddress = formatFullAddress(restaurant);
  const phoneText = getText(restaurant.phone || restaurant.phoneNumber || restaurant.telephone, 'en');

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <nav aria-label="Breadcrumb" className="mb-6">
        <Link to="/" className="text-sm font-medium text-blue-700 hover:underline">&larr; Back to Directory</Link>
      </nav>

      <header className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">{getText(restaurant.name, language)}</h1>
            <p className="mt-1 text-base font-medium text-slate-600">
              {[getText(restaurant.cuisine, language), getText(restaurant.neighborhood || restaurant.city, 'en')].filter(Boolean).join(' • ')}
            </p>
            {fullAddress && <p className="mt-2 text-sm text-slate-600"><span className="font-semibold text-slate-800">Address:</span> {fullAddress}</p>}
            {phoneText && (
              <p className="mt-1 text-sm text-slate-600">
                <span className="font-semibold text-slate-800">Phone:</span>{' '}
                <a href={`tel:${phoneText.replace(/[^+\d]/g, '')}`} className="text-blue-700 hover:underline">{phoneText}</a>
              </p>
            )}
            {restaurant.hours && <p className="mt-1 text-sm text-slate-600">Hours: {getText(restaurant.hours, 'en')}</p>}
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="lang-select" className="text-sm font-medium text-slate-700">Language:</label>
            <select id="lang-select" value={language} onChange={(e) => setLanguage(e.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm">
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="zh">中文</option>
              <option value="vi">Tiếng Việt</option>
              <option value="tl">Tagalog</option>
            </select>
          </div>
        </div>
      </header>
      <nav aria-label="Menu Categories" className="mb-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        {categories.map((cat) => {
          const count = cat === 'All' ? menuItems.length : menuItems.filter((i) => i.category === cat).length;
          return (
            <button
              key={`tab-${cat}`}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={selectedCategory === cat}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                selectedCategory === cat ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </nav>

      <section aria-label={`${selectedCategory} Menu Items`}>
        {filteredItems.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <p className="text-base font-medium text-slate-700">No items listed under {selectedCategory} yet.</p>
          </div>
        ) : (
                   <>
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredItems.slice(0, visibleCount).map((item) => (
                <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-lg font-bold text-slate-900">{item.name}</h2>
                    <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-sm font-bold text-emerald-800">{item.price}</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold uppercase text-slate-500">{item.category}</p>
                  {item.description && <p className="mt-2 text-sm text-slate-600">{item.description}</p>}
                  {item.dietary.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.dietary.map((tag: string, idx: number) => (
                        <span key={`${item.id}-tag-${idx}`} className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">{tag}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>

            {filteredItems.length > visibleCount && (
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 30)}
                  className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  Show More Dishes ({filteredItems.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>

                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {relatedRestaurants.length > 0 && (
        <section aria-label="Explore More Menus" className="mt-12 border-t border-slate-200 pt-8">
          <h2 className="mb-4 text-xl font-bold text-slate-900">Explore More Menus</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {relatedRestaurants.map((rel: any, idx: number) => {
              const relId = String(rel?.id || rel?.slug || idx);
              return (
                <Link
                  key={`rel-${relId}`}
                  to="/restaurants/$restaurantId"
                  params={{ restaurantId: relId }}
                  className="rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-600"
                >
                  <p className="font-bold text-slate-900">{getText(rel?.name, language) || 'Restaurant'}</p>
                  <p className="text-sm text-slate-600">{getText(rel?.cuisine, language)}</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
