import { ArrowUpLeft } from "lucide-react";
import { TryOnTeaser } from "@/components/store/try-on-teaser";
import { ExperienceIntro } from "@/components/store/experience-intro";
import { uiConfig } from "@/config/ui";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { LandingHero } from "@/components/landing/landing-hero";
import { CollectionStory } from "@/components/landing/collection-story";
import { CollectionCarousel } from "@/components/store/collection-carousel";
import { ScrollReveal } from "@/components/common/scroll-reveal";
import { getCatalog } from "@/services/catalog.service";
export const revalidate = 60;
/** لندینگ روایت برند است؛ مجموعه‌های landingEnabled معرفی می‌شوند و کاتالوگ کامل در shop می‌ماند. */
export default async function LandingPage() {
  const { categories, products } = await getCatalog();
  const heroProducts = products
    .filter((product) => product.isHero)
    .sort((a, b) => (a.heroOrder ?? Infinity) - (b.heroOrder ?? Infinity));
  const selected = categories
    .filter((item) => item.landingEnabled)
    .sort((a, b) => a.landingOrder - b.landingOrder);
  const stories = selected.slice(0, uiConfig.landingCollections).map((category) => ({
    category,
    products: products
      .filter((product) => product.category === category.id)
      .sort((a, b) => (b.soldCount ?? 0) - (a.soldCount ?? 0))
      .slice(0, uiConfig.landingProductsPerCollection),
  }));
  return (
    <>
      <SiteHeader initialCategories={categories} />
      <main>
        <LandingHero products={heroProducts} />
        <ExperienceIntro />
        <TryOnTeaser />
        <section className="site-container py-20 md:py-28">
          <ScrollReveal>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="section-kicker mb-4">سبک شما، امضای شما</p>
                <h2 className="text-3xl leading-relaxed md:text-4xl">
                  هر مجموعه، یک شخصیت.
                </h2>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 border-b border-gold pb-2 text-sm transition-colors hover:text-highlight"
              >
                تماشای همهٔ ساعت‌ها
                <ArrowUpLeft aria-hidden className="size-4 shrink-0" />
              </Link>
            </div>
            <CollectionCarousel
              categories={selected.length ? selected : categories}
            />
          </ScrollReveal>
        </section>
        <section className="bg-forest px-6 py-16 text-center text-ivory">
          <ScrollReveal>
            <p className="text-xs text-gold-light">نگاهی نزدیک‌تر به جزئیات</p>
            <h2 className="mx-auto mt-6 max-w-3xl text-2xl font-light leading-loose md:text-4xl">
              زیبایی، در چیزهایی‌ست
              <br />
              که با گذشت زمان می‌مانند.
            </h2>
          </ScrollReveal>
        </section>
        {stories.map((story, index) => (
          <CollectionStory key={story.category.id} {...story} index={index} />
        ))}
        <section className="site-container py-20 text-center">
          <ScrollReveal>
            <p className="text-sm text-muted-foreground">
              انتخاب بعدی شما کدام است؟
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-forest px-9 py-4 text-sm text-white transition-all hover:-translate-y-1 hover:bg-forest-light"
            >
              ورود به دنیای ساعت‌ها
              <ArrowUpLeft aria-hidden className="size-4 shrink-0" />
            </Link>
          </ScrollReveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
