import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { houstonMenus } from '../data/houstonMenus';

export const Route = createFileRoute('/restaurants/$restaurantId')({
  component: RestaurantDetailPage,
});

const ITEMS_PER_PAGE = 12;

function getText(value: unknown, lang = 'en'): string {
  if (!value) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  if (typeof value === 'object') {
    const rec = value as Record<string, string>;
    return rec[lang] || rec.en || Object.values(rec)[0] || '';
  }
  return '';
}

function normalizeSection(raw: string): string {
  const s = raw.toLowerCase();
  if (s.includes('app') || s.includes('starter') || s.includes('soup') || s.includes('salad')) {
    return 'Appetizers, Soups & Salads';
  }
  if (s.includes('noodle') || s.includes('rice') || s.includes('handheld') || s.includes('sandwich') || s.includes('side')) {
    return 'Noodles, Rice, Handhelds & Sides';
  }
  if (s.includes('drink') || s.includes('bev') || s.includes('dessert') || s.includes('sweet') || s.includes('tea') || s.includes('coffee')) {
    return 'Beverages & Desserts';
  }
  return 'Main Entrees & Grill';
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
    ...(Array.isArray(item?.dietary) ? item.dietary : new Array()),
    ...(Array.isArray(item?.tags) ? item.tags : new Array()),
    ...(Array.isArray(item?.dietaryInfo) ? item.dietaryInfo : new Array()),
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
  if (tags.has('Vegan')) tags.add('Vegetarian');
  return Array.from(tags);
}

interface MenuPageData {
  pageNumber: number;
  sectionTitle: string;
  items: Array<{
    id: string;
    name: string;
    description: string;
    section: string;
    price: string;
    dietary: string[];
  }>;
}

function RestaurantDetailPage() {
  const { restaurantId } = Route.useParams();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [language, setLanguage] = useState<string>('en');
  const [remoteMenu, setRemoteMenu] = useState<any[] | null>(null);
  const pageHeadingRef = useRef<HTMLHeadingElement | null>(null);

  const restaurant = useMemo(() => {
    const list = Array.isArray(houstonMenus) ? houstonMenus : new Array();
    return list.find((r: any) => String(r?.id) === String(restaurantId) || String(r?.slug) === String(restaurantId));
  }, [restaurantId]);

  useEffect(() => {
    setRemoteMenu(null);
    setCurrentPage(1);
    if (!restaurantId) return;
    fetch(`/menus/${encodeURIComponent(restaurantId)}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.menu)) setRemoteMenu(data.menu);
      })
      .catch(() => {});
  }, [restaurantId]);

  const menuPages: MenuPageData[] = useMemo(() => {
    if (!restaurant) return new Array();
    let raw: any[] = new Array();
    if (Array.isArray(remoteMenu)) raw = remoteMenu;
    else if (Array.isArray((restaurant as any).menu)) raw = (restaurant as any).menu;

    const normalized = raw.map((item: any, idx: number) => ({
      id: item?.id ? String(item.id) : `${restaurantId}-item-${idx}`,
      name: getText(item?.name || item?.title, language) || `Menu Item ${idx + 1}`,
      description: getText(item?.description || item?.desc, language),
      section: normalizeSection(getText(item?.category || item?.section, 'en') || 'Main Entrees & Grill'),
      price: typeof item?.price === 'number' ? `$${item.price.toFixed(2)}` : getText(item?.price, 'en') || 'Market Price',
      dietary: getDietaryTags(item),
    }));

    const sectionOrder = [
      'Appetizers, Soups & Salads',
      'Main Entrees & Grill',
      'Noodles, Rice, Handhelds & Sides',
      'Beverages & Desserts',
    ];

    const pages: MenuPageData[] = new Array();
    for (const secTitle of sectionOrder) {
      const secItems = normalized.filter((i) => i.section === secTitle);
      if (secItems.length === 0) continue;
      for (let offset = 0; offset < secItems.length; offset += ITEMS_PER_PAGE) {
        const chunk = secItems.slice(offset, offset + ITEMS_PER_PAGE);
        const partNum = Math.floor(offset / ITEMS_PER_PAGE) + 1;
        const totalParts = Math.ceil(secItems.length / ITEMS_PER_PAGE);
        pages.push({
          pageNumber: pages.length + 1,
          sectionTitle: totalParts > 1 ? `${secTitle} (Part ${partNum} of ${totalParts})` : secTitle,
          items: chunk,
        });
      }
    }
    return pages;
  }, [restaurant, restaurantId, language, remoteMenu]);

  const activePageData = menuPages[currentPage - 1] || menuPages[0] || null;

  function jumpToPage(pageNum: number) {
    setCurrentPage(pageNum);
    requestAnimationFrame(() => {
      pageHeadingRef.current?.focus();
    });
  }

  const relatedRestaurants = useMemo(() => {
    const list = Array.isArray(houstonMenus) ? houstonMenus : new Array();
    return list.filter((r: any) => String(r?.id) !== String(restaurantId)).slice(0, 4);
  }, [restaurantId]);

  if (!restaurant) {
    return (
      <main id="main-content" className="mx-auto max-w-4xl px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Restaurant Not Found</h1>
        <p className="mt-2 text-slate-600">No menu data found for &ldquo;{restaurantId}&rdquo;.</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Back to All Restaurants
        </Link>
      </main>
    );
  }

  const fullAddress = formatFullAddress(restaurant);
  const phoneText = getText((restaurant as any).phone || (restaurant as any).phoneNumber, 'en');

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-8">
      <nav aria-label="Breadcrumb" className="mb-6">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center text-base font-medium text-blue-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          &larr; Back to Directory
        </Link>
      </nav>

      <header className="mb-8 rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">{getText(restaurant.name, language)}</h1>
            <p className="mt-1 text-base font-medium text-slate-700">
              {[getText((restaurant as any).cuisine, language), getText(restaurant.neighborhood || restaurant.city, 'en')]
                .filter(Boolean)
                .join(' • ')}
            </p>
            {fullAddress && (
              <p className="mt-2 text-base text-slate-700">
                <span className="font-semibold text-slate-900">Address:</span> {fullAddress}
              </p>
            )}
            {phoneText && (
              <p className="mt-1 text-base text-slate-700">
                <span className="font-semibold text-slate-900">Phone:</span>{' '}
                <a
                  href={`tel:${phoneText.replace(/[^+\d]/g, '')}`}
                  className="font-semibold text-blue-700 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  {phoneText}
                </a>
              </p>
            )}
            {(restaurant as any).hours && (
              <p className="mt-1 text-base text-slate-700">
                <span className="font-semibold text-slate-900">Hours:</span> {getText((restaurant as any).hours, 'en')}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="lang-select" className="text-base font-semibold text-slate-900">
              Language:
            </label>
            <select
              id="lang-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="min-h-11 rounded-lg border-2 border-slate-300 bg-white px-3 py-2 text-base font-medium text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="zh">中文</option>
              <option value="vi">Tiếng Việt</option>
              <option value="tl">Tagalog</option>
            </select>
          </div>
        </div>
      </header>

      {menuPages.length > 0 && (
        <nav aria-label="Jump to Menu Page" className="mb-8 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p id="menu-page-jump-label" className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-700">
            Jump Directly to Menu Page ({menuPages.length} Pages)
          </p>
          <div role="group" aria-labelledby="menu-page-jump-label" className="flex flex-wrap gap-2">
            {menuPages.map((pg) => {
              const isCurrent = pg.pageNumber === currentPage;
              return (
                <button
                  key={`jump-page-${pg.pageNumber}`}
                  type="button"
                  onClick={() => jumpToPage(pg.pageNumber)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`min-h-11 rounded-lg border-2 px-4 py-2 text-left text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                    isCurrent
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-300 bg-white text-slate-900 hover:border-slate-900'
                  }`}
                >
                  Page {pg.pageNumber}: {pg.sectionTitle}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      <div aria-live="polite" className="sr-only">
        {activePageData
          ? `Showing Menu Page ${activePageData.pageNumber} of ${menuPages.length}: ${activePageData.sectionTitle}, ${activePageData.items.length} items.`
          : 'Loading menu items.'}
      </div>

      {activePageData ? (
        <section
          aria-labelledby={`menu-page-heading-${activePageData.pageNumber}`}
          className="rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-slate-900 pb-3">
            <h2
              id={`menu-page-heading-${activePageData.pageNumber}`}
              ref={pageHeadingRef}
              tabIndex={-1}
              className="text-2xl font-extrabold text-slate-900 focus:outline-none"
            >
              Page {activePageData.pageNumber}: {activePageData.sectionTitle}
            </h2>
            <span className="text-sm font-semibold text-slate-600">
              Page {activePageData.pageNumber} of {menuPages.length}
            </span>
          </div>

          <ul className="divide-y divide-slate-200">
            {activePageData.items.map((item) => (
              <li
                key={item.id}
                aria-label={`${item.name}, Price ${item.price}${item.description ? `, ${item.description}` : ''}`}
                className="py-4 first:pt-0 last:pb-0"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
                  <span className="shrink-0 text-lg font-extrabold text-emerald-900" aria-label={`Price ${item.price}`}>
                    {item.price}
                  </span>
                </div>
                {item.description && <p className="mt-1 text-base text-slate-700">{item.description}</p>}
                {item.dietary.length > 0 && (
                  <ul aria-label="Dietary information" className="mt-2 flex flex-wrap gap-1.5">
                    {item.dietary.map((tag: string, idx: number) => (
                      <li
                        key={`${item.id}-tag-${idx}`}
                        className="rounded border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-800"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {menuPages.length > 1 && (
            <nav aria-label="Menu Page Pagination" className="mt-8 flex items-center justify-between border-t border-slate-200 pt-4">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => jumpToPage(currentPage - 1)}
                className="min-h-11 rounded-lg border-2 border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                &larr; Previous Page
              </button>
              <span className="text-sm font-semibold text-slate-700">
                Page {currentPage} of {menuPages.length}
              </span>
              <button
                type="button"
                disabled={currentPage >= menuPages.length}
                onClick={() => jumpToPage(currentPage + 1)}
                className="min-h-11 rounded-lg border-2 border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Next Page &rarr;
              </button>
            </nav>
          )}
        </section>
      ) : (
        <div className="rounded-xl border border-slate-300 bg-slate-50 p-8 text-center">
          <p className="text-base font-medium text-slate-700">Loading menu pages...</p>
        </div>
      )}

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
                  className="rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <p className="font-bold text-slate-900">{getText(rel?.name, language) || 'Restaurant'}</p>
                  <p className="text-sm text-slate-600">{getText((rel as any)?.cuisine, language)}</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
