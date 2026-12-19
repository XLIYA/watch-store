import { ArrowUpLeft, ChevronLeft, Slash } from "lucide-react";
import { ProductSelectionActions } from "@/components/store/product-selection-actions";
import { categoryHref, groupHref } from "@/features/catalog/catalog-navigation";

import { formatNumber } from "@/lib/format";
import Link from "next/link";
import { notFound } from "next/navigation";

import sanitizeHtml from "sanitize-html";

import { ProductGallery } from "@/components/product/product-gallery";
import { ProductPurchasePanel } from "@/components/product/product-purchase-panel";
import { SimilarProducts } from "@/components/product/similar-products";

import { getCatalog } from "@/services/catalog.service";

interface ProductPageProps {
  params: Promise<{
    productId: string;
  }>;
}

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: ProductPageProps) {
  const { productId } = await params;

  const numericProductId = Number(productId);

  if (!Number.isInteger(numericProductId) || numericProductId <= 0) {
    notFound();
  }

  const { products, categories, groups } = await getCatalog();
  const product = products.find((item) => item.id === numericProductId);
  if (!product) notFound();

  const category = categories.find((item) => item.id === product.category) ?? null;
  const subcategory = groups.find((item) => item.id === product.subcategory) ?? null;
  const similarProducts = products
    .filter((item) => item.id !== product.id)
    .sort((a, b) =>
      Number(b.category === product.category) - Number(a.category === product.category) ||
      (b.soldCount ?? 0) - (a.soldCount ?? 0)
    )
    .slice(0, 6);
  const images =
    product.images?.length > 0
      ? product.images
      : product.thumbnail
        ? [product.thumbnail]
        : [];

  /*
   * توضیحات از Backend می‌آید،
   * بنابراین قبل از dangerouslySetInnerHTML
   * آن را Sanitise می‌کنیم.
   */
  const safeDescription = sanitizeHtml(product.description, {
    allowedTags: ["p", "br", "strong", "b", "em", "i", "ul", "ol", "li"],

    allowedAttributes: {},
  });

  return (
    <main>
      {/* Breadcrumb */}
      <div className="border-b border-border">
        <div className="site-container">
          <nav
            aria-label="مسیر صفحه"
            className="flex min-h-12 flex-wrap items-center gap-2 py-3 text-xs text-muted-foreground"
          >
            <Link
              href="/shop"
              className="luxury-transition hover:text-foreground"
            >
              فروشگاه
            </Link>

            {category ? (
              <>
                <ChevronLeft aria-hidden className="size-3 shrink-0" />

                <Link
                  href={categoryHref(category.slug)}
                  className="luxury-transition hover:text-foreground"
                >
                  {category.name}
                </Link>
              </>
            ) : null}

            {subcategory ? (
              <>
                <ChevronLeft aria-hidden className="size-3 shrink-0" />

                <Link
                  href={groupHref(subcategory.slug)}
                  className="text-foreground/70"
                >
                  {subcategory.name}
                </Link>
              </>
            ) : null}
          </nav>
        </div>
      </div>

      {/* Main Product */}
      <section className="border-b border-border">
        <div className="site-container grid items-start gap-8 py-10 lg:grid-cols-2 lg:py-16">
          {/* Gallery */}
          <div className="overflow-hidden rounded-xl bg-secondary lg:sticky lg:top-28">
            <ProductGallery images={images} productName={product.name} />
          </div>

          {/* Product Information */}
          <div className="flex items-center">
            <div className="w-full px-2 py-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-xl">
                {/* Category */}
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  {category ? (
                    <Link
                      href={categoryHref(category.slug)}
                      className="rounded-full border border-highlight/20 bg-forest/5 px-4 py-2 text-highlight transition-colors hover:bg-forest/10"
                    >
                      {category.name}
                    </Link>
                  ) : null}

                  {category && subcategory ? (
                    <Slash aria-hidden className="size-3 text-border" />
                  ) : null}

                  {subcategory ? (
                    <Link
                      href={groupHref(subcategory.slug)}
                      className="inline-flex items-center gap-1 rounded-full border border-highlight/20 px-4 py-2 text-highlight underline-offset-4 transition-colors hover:bg-forest/5 hover:underline"
                    >
                      {subcategory.name}
                      <ArrowUpLeft aria-hidden className="size-3.5" />
                    </Link>
                  ) : null}
                </div>

                {/* Brand */}
                <p dir="auto" className="section-eyebrow mt-7">
                  {product.brand}
                </p>

                {/* Name */}
                <h1
                  dir="auto"
                  className="mt-5 text-right font-sans text-3xl font-medium leading-relaxed sm:text-4xl"
                >
                  {product.name}
                </h1>

                <div className="mt-6">
                  <ProductSelectionActions
                    id={product.id}
                    name={product.name}
                  />
                </div>

                {/* Price */}
                <p className="mt-7 text-xl font-medium">
                  {formatNumber(product.price)} تومان
                </p>

                <div className="mt-8 luxury-divider" />

                {/* Stock */}
                <div className="mt-7 flex items-center justify-between gap-6 text-sm">
                  <span className="text-muted-foreground">وضعیت موجودی</span>

                  <span>
                    {product.quantity > 0
                      ? `${formatNumber(product.quantity)} عدد موجود`
                      : "اتمام موجودی"}
                  </span>
                </div>

                {/* عنوان و قاب مستقل مرز توضیحات را از قیمت و انتخاب رنگ مشخص می‌کند؛ HTML همچنان پاک‌سازی می‌شود. */}
                <section
                  aria-labelledby="product-description"
                  className="mt-8 rounded-2xl border border-border bg-secondary/30 p-5 sm:p-6"
                >
                  <h2
                    id="product-description"
                    className="mb-4 text-base font-medium text-highlight"
                  >
                    دربارهٔ این ساعت
                  </h2>
                  <div
                    className="text-sm leading-8 text-muted-foreground [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pr-5 [&_ol]:list-decimal [&_ol]:pr-5 [&_strong]:text-foreground"
                    dangerouslySetInnerHTML={{
                      __html:
                        safeDescription || "توضیحی برای این ساعت ثبت نشده است.",
                    }}
                  />
                </section>

                {/* Purchase */}
                <ProductPurchasePanel product={product} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Similar products */}
      <SimilarProducts products={similarProducts} category={category} />
    </main>
  );
}
