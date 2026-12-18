import { SelectedProducts } from "@/components/store/selected-products";
import { getCatalog } from "@/services/catalog.service";
export const revalidate = 60;
export default async function ComparePage() {
  const { categories, groups } = await getCatalog();
  return (
    <SelectedProducts kind="compare" categories={categories} groups={groups} />
  );
}
