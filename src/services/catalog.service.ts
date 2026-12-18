import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { previewOnly, readCatalog } from "../../server/catalog";
import { getCategories, getSubcategories } from "./categories.service";
import { apiClient } from "./api/api-client";
import { endpoints } from "@/config/api";
import type { Category, Subcategory } from "@/types/category";
import type { Product } from "@/types/product";

type Catalog = {
  categories: Category[];
  groups: Subcategory[];
  products: Product[];
};

// Page rendering needs several lists from the same catalog, never session or order data.
export const getCatalog = cache(async (): Promise<Catalog> => {
  if (previewOnly || process.env.DATABASE_URL) {
    const catalog: Catalog = await readCatalog();
    catalog.categories.sort((a, b) => a.homeOrder - b.homeOrder);
    return catalog;
  }
  // The standalone development API is not available during next build.
  await connection();
  const [categories, groups, { data: products }] = await Promise.all([
    getCategories(),
    getSubcategories(),
    apiClient.get<Product[]>(endpoints.products),
  ]);
  return { categories, groups, products };
});
