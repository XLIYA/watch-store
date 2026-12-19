import { ChevronLeft, Ellipsis } from "lucide-react";
import {
  CollectionNavigation,
  CollectionNavigationLink,
} from "@/components/store/collection-navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { notFound, redirect } from "next/navigation";
import { getCatalog } from "@/services/catalog.service";
import type { ProductSort } from "@/services/products.service";
import { toPaginatedResult } from "@/services/api/pagination";
import { CatalogSidebar } from "@/components/store/catalog-sidebar";
import { ProductCard } from "@/components/store/product-card";
import {
  groupHref,
  collectionPageHref,
  paginationWindow,
} from "@/features/catalog/catalog-navigation";
import { formatNumber } from "@/lib/format";
import rules from "../../../../../shared/product-rules.json";

export const dynamic = "force-dynamic";
const sorting: { value: ProductSort; label: string }[] = [
  { value: "newest", label: "جدیدترین" },
  { value: "price-asc", label: "کمترین قیمت" },
  { value: "price-desc", label: "بیشترین قیمت" },
  { value: "popular", label: "محبوب‌ترین" },
];

/** URL منبع وضعیت فیلتر و صفحه است؛ Server Component نتیجهٔ درست را برای refresh و بازکردن تب جدید می‌سازد. */
export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ categorySlug: string }>;
  searchParams: Promise<{ page?: string; sort?: string }>;
}) {
  const [{ categorySlug }, query, { categories, groups, products }] = await Promise.all([
    params,
    searchParams,
    getCatalog(),
  ]);
  const group = groups.find((item) => item.slug === categorySlug);
  const parent = group
    ? categories.find((item) => item.id === group.category)
    : categories.find((item) => item.slug === categorySlug);
  if (!parent && categorySlug !== "all") notFound();
  const title = group?.name ?? parent?.name ?? "همهٔ ساعت‌ها";
  const requestedPage = Number(query.page ?? 1);
  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
  const sort =
    sorting.find((option) => option.value === query.sort)?.value ?? "newest";
  const matching = products
    .filter((p) => (!parent || p.category === parent.id) && (!group || p.subcategory === group.id))
    .sort((a, b) => {
      switch (sort) {
        case "popular": return b.soldCount - a.soldCount;
        case "price-asc": return a.price - b.price;
        case "price-desc": return b.price - a.price;
        default: return b.createdAt - a.createdAt;
      }
    });
  const start = (page - 1) * rules.pageSize;
  const result = toPaginatedResult(
    matching.slice(start, start + rules.pageSize),
    matching.length,
    page,
    rules.pageSize,
  );
  if (page > Math.max(1, result.totalPages))
    redirect(
      collectionPageHref(categorySlug, Math.max(1, result.totalPages), sort),
    );
  return (
    <main className="site-container py-10 md:py-16">
      <nav
        aria-label="مسیر صفحه"
        className="mb-8 flex flex-wrap items-center gap-3 text-xs text-muted-foreground"
      >
        <Link href="/shop">فروشگاه</Link>
        <ChevronLeft aria-hidden className="size-3 shrink-0" />
        {group && parent && (
          <>
            <Link href={groupHref(parent.slug)}>{parent.name}</Link>
            <ChevronLeft aria-hidden className="size-3 shrink-0" />
          </>
        )}
        <span className="text-foreground">{title}</span>
      </nav>
      <header className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="section-kicker mb-4">انتخابی برای هر لحظه</p>
          <h1 className="editorial-title">{title}</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          {formatNumber(result.total)} ساعت در این مجموعه
        </p>
      </header>
      <CollectionNavigation>
        <div className="grid items-start gap-8 lg:grid-cols-[230px_minmax(0,1fr)]">
          <CatalogSidebar
            categories={categories}
            groups={groups}
            activeSlug={categorySlug}
          />
          <section aria-label={`ساعت‌های ${title}`}>
            <nav
              aria-label="مرتب‌سازی محصولات"
              className="mb-7 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
            >
              {sorting.map((option) => (
                <CollectionNavigationLink
                  key={option.value}
                  href={collectionPageHref(categorySlug, 1, option.value)}
                  aria-current={sort === option.value ? "true" : undefined}
                  className={`rounded-md border px-4 py-3 text-center text-xs transition-colors sm:py-2 ${sort === option.value ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-secondary"}`}
                >
                  {option.label}
                </CollectionNavigationLink>
              ))}
            </nav>
            {result.data.length ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {result.data.map((product, index) => (
                  <ProductCard key={product.id} product={product} priority={index === 0} />
                ))}
              </div>
            ) : (
              <div className="surface py-20 text-center">
                <h2 className="text-xl">هنوز ساعتی در این گروه نیست</h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  مجموعه‌های دیگر را از فهرست انتخاب کنید.
                </p>
              </div>
            )}
            {result.totalPages > 1 && (
              <nav
                aria-label="صفحه‌بندی محصولات"
                className="mt-10 flex flex-wrap items-center justify-center gap-2"
                dir="rtl"
              >
                {/* ظاهر مشترک با ادمین؛ لینک واقعی، مرتب‌سازی و بازشدن در تب جدید را حفظ می‌کند. */}
                {page > 1 ? (
                  <Button asChild variant="outline">
                    <CollectionNavigationLink
                      href={collectionPageHref(categorySlug, page - 1, sort)}
                    >
                      قبلی
                    </CollectionNavigationLink>
                  </Button>
                ) : (
                  <Button variant="outline" disabled>
                    قبلی
                  </Button>
                )}
                {paginationWindow(page, Math.max(1, result.totalPages)).map(
                  (value, index, items) => (
                    <span key={value} className="flex items-center gap-2">
                      {index > 0 && value - items[index - 1] > 1 && (
                        <Ellipsis aria-hidden className="size-4" />
                      )}
                      <Button
                        asChild
                        variant={value === page ? "default" : "outline"}
                      >
                        <CollectionNavigationLink
                          aria-current={value === page ? "page" : undefined}
                          href={collectionPageHref(categorySlug, value, sort)}
                        >
                          {formatNumber(value)}
                        </CollectionNavigationLink>
                      </Button>
                    </span>
                  ),
                )}
                {page < result.totalPages ? (
                  <Button asChild variant="outline">
                    <CollectionNavigationLink
                      href={collectionPageHref(categorySlug, page + 1, sort)}
                    >
                      بعدی
                    </CollectionNavigationLink>
                  </Button>
                ) : (
                  <Button variant="outline" disabled>
                    بعدی
                  </Button>
                )}
              </nav>
            )}
          </section>
        </div>
      </CollectionNavigation>
    </main>
  );
}
