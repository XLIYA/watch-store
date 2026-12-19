"use client";
import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { CollectionNavigationLink as Link } from "./collection-navigation";
import { CategoryIcon } from "./category-icon";
import type { Category, Subcategory } from "@/types/category";
import { groupHref } from "@/features/catalog/catalog-navigation";

export function CatalogSidebar({
  categories,
  groups,
  activeSlug,
}: {
  categories: Category[];
  groups: Subcategory[];
  activeSlug: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const navigationId = useId();
  return (
    <aside className="surface h-fit p-5 lg:sticky lg:top-28">
      <p className="section-kicker mb-5 hidden lg:flex">مجموعه‌های ساعت</p>
      {/* در موبایل فهرست جمع می‌شود تا محصولات زیر چندین ردیف فیلتر پنهان نمانند؛ همان nav در دسکتاپ همیشه دیده می‌شود. */}
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={navigationId}
        onClick={() => setExpanded((value) => !value)}
        className="flex w-full items-center justify-between text-sm lg:hidden"
      >
        گروه‌های ساعت
        {expanded ? <Minus aria-hidden className="size-4" /> : <Plus aria-hidden className="size-4" />}
      </button>
      <nav
        id={navigationId}
        aria-label="گروه‌های محصولات"
        className={`${expanded ? "block mt-4" : "hidden"} divide-y divide-border lg:block lg:mt-0`}
      >
        <Link
          href={groupHref("all")}
          aria-current={activeSlug === "all" ? "page" : undefined}
          className="block rounded-md px-3 py-2 text-sm hover:bg-secondary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
        >
          همهٔ ساعت‌ها
        </Link>
        {categories.map((category) => (
          <details
            key={category.id}
            open={category.slug === activeSlug || groups.some(
              (group) =>
                group.category === category.id && group.slug === activeSlug,
            )}
            className="group py-3"
          >
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-medium [&::-webkit-details-marker]:hidden">
              <CategoryIcon name={category.icon} className="size-4 text-gold" />
              {category.name}
              <Plus aria-hidden className="mr-auto size-4 text-muted-foreground group-open:hidden" />
              <Minus aria-hidden className="mr-auto hidden size-4 text-muted-foreground group-open:block" />
            </summary>
            <ul className="mt-3 space-y-1 border-r border-border pr-3">
              {[
                { slug: category.slug, name: "همهٔ مدل‌های " + category.name },
                ...groups.filter((group) => group.category === category.id),
              ].map((group) => (
                  <li key={group.slug}>
                    <Link
                      href={groupHref(group.slug)}
                      aria-current={group.slug === activeSlug ? "page" : undefined}
                      className={`block rounded-md px-3 py-2 text-sm transition-colors ${group.slug === activeSlug ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"}`}
                    >
                      {group.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </details>
        ))}
      </nav>
    </aside>
  );
}
