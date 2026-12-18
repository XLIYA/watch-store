import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import { formatNumber } from "@/lib/format";
import { TryOnTeaser } from "@/components/store/try-on-teaser";
import { ExperienceIntro } from "@/components/store/experience-intro";
import rules from "../../../../shared/product-rules.json";
import { CategoryProductSection } from "@/components/store/category-product-section";
import { CollectionCarousel } from "@/components/store/collection-carousel";

import { getCatalog } from "@/services/catalog.service";

export const revalidate = 60;
/** تمام گروه‌ها قابل دسترسی‌اند، اما ویترین شش‌تایی فقط برای انتخاب ادمین ساخته می‌شود؛ گروه غیرمنتخب مخفی از فروش نیست. */
export default async function ShopPage() {
  const { categories, groups, products } = await getCatalog();
  const collections = categories.filter((category) => category.featured).map((category) => {
    const matches = products
      .filter((product) => product.category === category.id)
      .sort((a, b) => b.createdAt - a.createdAt);
    return { category, total: matches.length, products: matches.slice(0, rules.featuredCount) };
  });
  return (
    <main>
      <header className="overflow-hidden bg-forest text-ivory">
        <div className="site-container py-12 md:py-16">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-4 text-xs text-gold-light">کاتالوگ خانهٔ ساعت</p>
              <h1 className="text-3xl leading-relaxed md:text-4xl">
                از کدام مجموعه شروع می‌کنید؟
              </h1>
            </div>
            <Link
              href="/collections/all"
              className="inline-flex items-center gap-3 rounded-full border border-gold-light/60 px-5 py-3 text-sm text-gold-light transition-colors hover:bg-gold-light hover:text-forest"
            >
              همهٔ ساعت‌ها · {formatNumber(products.length)} مدل
              <ArrowUpLeft className="size-4" />
            </Link>
          </div>
          <CollectionCarousel categories={categories} groups={groups} compact />
        </div>
      </header>
      <ExperienceIntro />
      <TryOnTeaser />
      <div id="collections">
        {collections.map((item) => (
          <CategoryProductSection
            key={item.category.id}
            {...item}
            groups={groups}
          />
        ))}
      </div>
    </main>
  );
}
