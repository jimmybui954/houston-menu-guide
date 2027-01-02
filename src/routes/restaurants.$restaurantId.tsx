import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { houstonMenus } from '../data/houstonMenus';

export const Route = createFileRoute('/restaurants/$restaurantId')({
  component: RestaurantDetailPage,
});

const ITEMS_PER_PAGE = 14;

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

interface MenuTheme {
  label: string;
  sheetBg: string;
  borderColor: string;
  headerBg: string;
  headerText: string;
  accentText: string;
  dividerColor: string;
  badgeBg: string;
  badgeText: string;
  fontClass: string;
}

function getCuisineTheme(cuisineRaw: string, nameRaw: string): MenuTheme {
  const s = `${cuisineRaw} ${nameRaw}`.toLowerCase();
  if (s.includes('argentin') || s.includes('steak') || s.includes('grill') || s.includes('bbq') || s.includes('brazil')) {
    return {
      label: 'Steakhouse & Grill',
      sheetBg: 'bg-[#FAF5EE]',
      borderColor: 'border-[#7F1D1D]',
      headerBg: 'bg-[#7F1D1D]',
      headerText: 'text-[#FFFBEB]',
      accentText: 'text-[#7F1D1D]',
      dividerColor: 'border-[#D6C7B2]',
      badgeBg: 'bg-[#F3E8D8]',
      badgeText: 'text-[#5C1919]',
      fontClass: 'font-serif',
    };
  }
  if (s.includes('ramen') || s.includes('chinese') || s.includes('dim sum') || s.includes('viet') || s.includes('sushi') || s.includes('asian') || s.includes('thai') || s.includes('korean')) {
    return {
      label: 'Asian Dining',
      sheetBg: 'bg-[#FFFDF7]',
      borderColor: 'border-[#991B1B]',
      headerBg: 'bg-[#991B1B]',
      headerText: 'text-[#FFFDF7]',
      accentText: 'text-[#991B1B]',
      dividerColor: 'border-[#E7D8C9]',
      badgeBg: 'bg-[#FEF2F2]',
      badgeText: 'text-[#7F1D1D]',
      fontClass: 'font-serif',
    };
  }
  if (s.includes('mexic') || s.includes('tex-mex') || s.includes('taco') || s.includes('latin') || s.includes('peru') || s.includes('colomb')) {
    return {
      label: 'Latin & Tex-Mex',
      sheetBg: 'bg-[#FFFBEB]',
      borderColor: 'border-[#9A3412]',
      headerBg: 'bg-[#9A3412]',
      headerText: 'text-[#FFFBEB]',
      accentText: 'text-[#9A3412]',
      dividerColor: 'border-[#FDE68A]',
      badgeBg: 'bg-[#FEF3C7]',
      badgeText: 'text-[#78350F]',
      fontClass: 'font-serif',
    };
  }
  return {
    label: 'Bistro & Cafe',
    sheetBg: 'bg-[#F8FAF8]',
    borderColor: 'border-[#1E3A2F]',
    headerBg: 'bg-[#1E3A2F]',
    headerText: 'text-[#F8FAF8]',
    accentText: 'text-[#1E3A2F]',
    dividerColor: 'border-[#CBD5E1]',
    badgeBg: 'bg-[#E6EFEA]',
    badgeText: 'text-[#1E3A2F]',
    fontClass: 'font-serif',
  };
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
  const [menuPhotoUrl, setMenuPhotoUrl] = useState<string | null>(null);
  const pageHeadingRef = useRef<HTMLHeadingElement | null>(null);

  const restaurant = useMemo(() => {
    const list = Array.isArray(houstonMenus) ? houstonMenus : new Array();
    return list.find((r: any) => String(r?.id) === String(restaurantId) || String(r?.slug) === String(restaurantId));
  }, [restaurantId]);

  useEffect(() => {
    setRemoteMenu(null);
    setMenuPhotoUrl(null);
    setCurrentPage(1);
    if (!restaurantId) return;
    fetch(`/menus/${encodeURIComponent(restaurantId)}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.menu)) setRemoteMenu(data.menu);
        if (typeof data?.menuImageUrl === 'string') setMenuPhotoUrl(data.menuImageUrl);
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

  const theme = getCuisineTheme(getText((restaurant as any).cuisine, 'en'), getText(restaurant.name, 'en'));
  const fullAddress = formatFullAddress(restaurant);
  const phoneText = getText((restaurant as any).phone || (restaurant as any).phoneNumber, 'en');

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-4 py-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center text-base font-semibold text-slate-900 underline hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          &larr; Back to Directory
        </Link>

        <div className="flex items-center gap-2">
          <label htmlFor="lang-select" className="text-base font-semibold text-slate-900">
            Language:
          </label>
          <select
            id="lang-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="min-h-11 rounded-lg border-2 border-slate-400 bg-white px-3 py-2 text-base font-medium text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="zh">中文</option>
            <option value="vi">Tiếng Việt</option>
            <option value="tl">Tagalog</option>
          </select>
        </div>
      </nav>

      {menuPages.length > 0 && (
        <nav aria-label="Jump Directly to Menu Page" className="mb-8 rounded-xl border-2 border-slate-200 bg-white p-4 shadow-sm">
          <p id="menu-page-jump-label" className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-800">
            Jump Directly to Menu Page ({menuPages.length} Pages)
          </p>
          <div role="group" aria-labelledby="menu-page-jump-label" className="grid gap-2 sm:grid-cols-2">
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
                      ? `${theme.headerBg} ${theme.headerText} ${theme.borderColor}`
                      : 'border-slate-300 bg-slate-50 text-slate-900 hover:border-slate-900'
                  }`}
                >
                  Page {pg.pageNumber}: {pg.sectionTitle}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {activePageData
          ? `Showing Menu Page ${activePageData.pageNumber} of ${menuPages.length}: ${activePageData.sectionTitle}, ${activePageData.items.length} items.`
          : 'Loading menu items.'}
      </p>

      <article
        aria-label={`${getText(restaurant.name, language)} Printed Menu`}
        className={`overflow-hidden rounded-2xl border-4 ${theme.borderColor} ${theme.sheetBg} shadow-lg`}
      >
        <header className={`${theme.headerBg} ${theme.headerText} px-6 py-8 text-center sm:px-10`}>
          <p className="text-xs font-bold uppercase tracking-[0.25em] opacity-90">
            {getText((restaurant as any).cuisine, language) || theme.label}
          </p>
          <h1 className={`mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl ${theme.fontClass}`}>
            {getText(restaurant.name, language)}
          </h1>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm sm:text-base">
            {fullAddress && <span>{fullAddress}</span>}
            {phoneText && (
              <a
                href={`tel:${phoneText.replace(/[^+\d]/g, '')}`}
                className="font-bold underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
              >
                {phoneText}
              </a>
            )}
          </div>
          {(restaurant as any).hours && (
            <p className="mt-2 text-xs sm:text-sm opacity-90">
              Hours: {getText((restaurant as any).hours, 'en')}
            </p>
          )}
        </header>

        <div className={`border-t-2 ${theme.borderColor} p-6 sm:p-10`}>
          {menuPhotoUrl && (
            <figure className={`mb-8 overflow-hidden rounded-xl border-2 ${theme.borderColor} bg-white p-3 text-center`}>
              <img
                src={menuPhotoUrl}
                alt={`Original printed menu page for ${getText(restaurant.name, language)}`}
                className="mx-auto max-h-96 w-auto rounded object-contain"
              />
              <figcaption className="mt-2 text-xs font-medium text-slate-600">
                Original Restaurant Menu Scan (Digitized Below for Screen Readers)
              </figcaption>
            </figure>
          )}

          {activePageData ? (
            <section aria-labelledby={`menu-page-heading-${activePageData.pageNumber}`}>
              <div className={`mb-8 border-b-2 ${theme.borderColor} pb-4 text-center`}>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-600">
                  Page {activePageData.pageNumber} of {menuPages.length}
                </p>
                <h2
                  id={`menu-page-heading-${activePageData.pageNumber}`}
                  ref={pageHeadingRef}
                  tabIndex={-1}
                  className={`mt-1 text-2xl font-extrabold sm:text-3xl ${theme.accentText} ${theme.fontClass} focus:outline-none`}
                >
                  {activePageData.sectionTitle}
                </h2>
              </div>

              <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2">
                {activePageData.items.map((item) => (
                  <li
                    key={item.id}
                    aria-label={`${item.name}, Price ${item.price}${item.description ? `, ${item.description}` : ''}`}
                    className={`border-b border-dashed ${theme.dividerColor} pb-4`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className={`text-lg font-bold text-slate-900 ${theme.fontClass}`}>
                        {item.name}
                      </h3>
                      <span
                        aria-hidden="true"
                        className={`mx-1 flex-1 border-b border-dotted ${theme.dividerColor}`}
                      />
                      <span
                        aria-label={`Price ${item.price}`}
                        className={`shrink-0 text-base font-extrabold ${theme.accentText}`}
                      >
                        {item.price}
                      </span>
                    </div>
                    {item.description && (
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                        {item.description}
                      </p>
                    )}
                    {item.dietary.length > 0 && (
                      <div aria-label="Dietary information" className="mt-2 flex flex-wrap gap-1.5">
                        {item.dietary.map((tag: string, idx: number) => (
                          <span
                            key={`${item.id}-tag-${idx}`}
                            className={`rounded px-2 py-0.5 text-xs font-bold ${theme.badgeBg} ${theme.badgeText}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>

              {menuPages.length > 1 && (
                <nav
                  aria-label="Menu Page Pagination"
                  className={`mt-10 flex items-center justify-between border-t-2 ${theme.borderColor} pt-5`}
                >
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => jumpToPage(currentPage - 1)}
                    className="min-h-11 rounded-lg border-2 border-slate-800 bg-white px-4 py-2 text-sm font-bold text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    &larr; Previous Page
                  </button>
                  <span className="text-sm font-bold text-slate-800">
                    Page {currentPage} of {menuPages.length}
                  </span>
                  <button
                    type="button"
                    disabled={currentPage >= menuPages.length}
                    onClick={() => jumpToPage(currentPage + 1)}
                    className="min-h-11 rounded-lg border-2 border-slate-800 bg-white px-4 py-2 text-sm font-bold text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    Next Page &rarr;
                  </button>
                </nav>
              )}
            </section>
          ) : (
            <div className="p-8 text-center">
              <p className="text-base font-medium text-slate-700">Loading menu pages...</p>
            </div>
          )}
        </div>
      </article>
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
                  className="rounded-xl border-2 border-slate-200 bg-white p-4 hover:border-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <p className="font-bold text-slate-900">{getText(rel?.name, language) || 'Restaurant'}</p>
                  <p className="text-sm text-slate-700">{getText((rel as any)?.cuisine, language)}</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
