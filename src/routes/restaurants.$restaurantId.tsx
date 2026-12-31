import {
  Link,
  createFileRoute,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { ExternalLink, Phone } from "lucide-react";
import { Fragment } from "react";

import { DietaryTagList } from "@/components/DietaryTags";
import { ReadAloudToolbar } from "@/components/ReadAloudToolbar";
import { SampleBadge } from "@/components/SampleBadge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/context/preferences";
import { DAY_KEYS, getRestaurantById, type MenuItem } from "@/data/houstonMenus";
import { localize } from "@/data/translations";
import { formatDate, formatHours, formatPrice, telHref } from "@/utils/menuFormat";

export const Route = createFileRoute("/restaurants/$restaurantId")({
  loader: ({ params }) => {
    const restaurant = getRestaurantById(params.restaurantId);
    if (!restaurant) throw notFound();
    return {
      id: restaurant.id,
      name: restaurant.name,
      neighborhood: restaurant.neighborhood,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Restaurant not found — Houston Menu Directory" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${loaderData.name} menu — ${loaderData.neighborhood}, Houston | Houston Menu Directory`;
    const description = `Menu, hours, address and phone for ${loaderData.name} in ${loaderData.neighborhood}, Houston, TX, in five languages with read-aloud.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: RestaurantPage,
  notFoundComponent: RestaurantNotFound,
  errorComponent: RestaurantError,
});

function RestaurantNotFound() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-4xl font-semibold">{t("nf.title")}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{t("nf.body")}</p>
      <p className="mt-6">
        <Link to="/" className="text-link inline-flex min-h-11 items-center">
          {t("nf.back")}
        </Link>
      </p>
    </div>
  );
}

function RestaurantError({ reset }: ErrorComponentProps) {
  const { t } = useI18n();
  const router = useRouter();
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-4xl font-semibold">{t("nf.title")}</h1>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button
          type="button"
          onClick={() => {
            void router.invalidate();
            reset();
          }}
        >
          Try again
        </Button>
        <Link to="/" className="text-link inline-flex min-h-11 items-center">
          {t("nf.back")}
        </Link>
      </div>
    </div>
  );
}

const crumbLinkClass = "text-link inline-flex min-h-11 min-w-11 items-center justify-center";

function DishCard({ item }: { item: MenuItem }) {
  const { lang } = useI18n();
  return (
    <li className="flex flex-col overflow-hidden rounded-lg border-2 border-foreground/20 bg-card">
      {item.imageUrl !== null ? (
        <img
          src={item.imageUrl}
          alt={item.imageAlt ? localize(item.imageAlt, lang) : ""}
          width={960}
          height={720}
          loading="lazy"
          className="aspect-4/3 w-full object-cover"
        />
      ) : null}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-xl font-semibold">{localize(item.name, lang)}</h3>
        <p className="text-lg font-semibold">{formatPrice(item.price, lang)}</p>
        <p className="text-base">{localize(item.description, lang)}</p>
        <div className="mt-auto pt-1">
          <DietaryTagList tags={item.dietaryTags} />
        </div>
      </div>
    </li>
  );
}

function RestaurantPage() {
  const { t, lang } = useI18n();
  const { id } = Route.useLoaderData();
  const restaurant = getRestaurantById(id);
  if (!restaurant) return <RestaurantNotFound />;

  const crumbs = [
    { label: t("crumb.home"), search: {} },
    { label: t("state.TX"), search: { city: "all" } },
    { label: restaurant.city, search: {} },
    { label: restaurant.neighborhood, search: { hood: `zip-${restaurant.zip}` } },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Breadcrumb aria-label={t("crumb.label")}>
        <BreadcrumbList className="gap-x-2 gap-y-0 text-base text-foreground sm:gap-x-2">
          {crumbs.map((crumb, index) => (
            <Fragment key={index}>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/" search={crumb.search} className={crumbLinkClass}>
                    {crumb.label}
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </Fragment>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage className="inline-flex min-h-11 items-center font-semibold">
              {restaurant.name}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mt-4 flex flex-col items-start gap-3">
        <h1 className="text-4xl font-semibold sm:text-5xl">{restaurant.name}</h1>
        {restaurant.isPlaceholder ? <SampleBadge /> : null}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section
          aria-labelledby="details-heading"
          className="rounded-lg border-2 border-foreground/20 bg-card p-4 sm:p-5"
        >
          <h2 id="details-heading" className="text-xl font-semibold">
            {t("r.details")}
          </h2>
          <dl className="mt-3 grid gap-3 text-base">
            <div>
              <dt className="font-semibold">{t("r.address")}</dt>
              <dd>
                <address className="not-italic">{restaurant.address}</address>
              </dd>
            </div>
            {restaurant.phone !== "" ? (
              <div>
                <dt className="font-semibold">{t("r.phone")}</dt>
                <dd>
                  <a
                    href={telHref(restaurant.phone)}
                    aria-label={t("r.call", { name: restaurant.name, phone: restaurant.phone })}
                    className="text-link inline-flex min-h-11 items-center gap-1.5"
                  >
                    <Phone className="size-4 shrink-0" aria-hidden="true" />
                    {restaurant.phone}
                  </a>
                </dd>
              </div>
            ) : null}
            <div>
              <dt className="font-semibold">{t("r.source")}</dt>
              <dd>
                {restaurant.sourceUrl !== null ? (
                  <a
                    href={restaurant.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link inline-flex min-h-11 items-center gap-1.5"
                  >
                    {t("r.sourceLink")}
                    <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  t("r.noSource")
                )}
              </dd>
            </div>
            <div>
              <dt className="font-semibold">{t("r.lastVerified")}</dt>
              <dd>
                {restaurant.lastVerified !== null ? (
                  <time dateTime={restaurant.lastVerified}>
                    {formatDate(restaurant.lastVerified, lang)}
                  </time>
                ) : (
                  t("r.notVerified")
                )}
              </dd>
            </div>
          </dl>
        </section>

        <section
          aria-labelledby="hours-heading"
          className="rounded-lg border-2 border-foreground/20 bg-card p-4 sm:p-5"
        >
          <h2 id="hours-heading" className="text-xl font-semibold">
            {t("r.hours")}
          </h2>
          {restaurant.openingHours === null ? (
            <p className="mt-3 text-base">{t("r.hoursNotListed")}</p>
          ) : (
            <table aria-labelledby="hours-heading" className="mt-3 w-full text-left text-base">
              <thead className="sr-only">
                <tr>
                  <th scope="col">{t("r.day")}</th>
                  <th scope="col">{t("r.hours")}</th>
                </tr>
              </thead>
              <tbody>
                {DAY_KEYS.map((day) => {
                  const hours = restaurant.openingHours?.[day] ?? null;
                  return (
                    <tr key={day} className="border-b border-border last:border-b-0">
                      <th scope="row" className="py-1.5 pr-4 font-semibold">
                        {t(`day.${day}`)}
                      </th>
                      <td className="py-1.5">
                        {hours === null ? t("r.closed") : formatHours(hours, lang)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </section>
      </div>

      <div className="mt-6">
        <ReadAloudToolbar restaurant={restaurant} />
      </div>

      <nav aria-labelledby="jump-heading" className="mt-8">
        <p id="jump-heading" className="text-base font-semibold">
          {t("r.jump")}
        </p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {restaurant.categories.map((category) => (
            <li key={category.id}>
              <a
                href={`#category-${category.id}`}
                className="inline-flex min-h-11 items-center rounded-md border-2 border-input bg-card px-4 text-base font-semibold text-foreground hover:bg-accent hover:text-accent-foreground"
              >
                {localize(category.name, lang)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {restaurant.categories.map((category) => (
        <section
          key={category.id}
          id={`category-${category.id}`}
          aria-labelledby={`category-${category.id}-heading`}
          tabIndex={-1}
          className="mt-10"
        >
          <h2 id={`category-${category.id}-heading`} className="text-3xl font-semibold">
            {localize(category.name, lang)}
          </h2>
          <ul className="mt-4 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {category.items.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
