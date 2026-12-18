import { WatchFinder } from "@/components/store/watch-finder";
import { getCatalog } from "@/services/catalog.service";
export const revalidate = 60;
export default async function FinderPage() {
  const { categories, groups } = await getCatalog();
  return <WatchFinder categories={categories} groups={groups} />;
}
