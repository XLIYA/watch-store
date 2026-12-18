import { Skeleton } from "@/components/ui/skeleton";

export default function StoreLoading() {
  return (
    <main role="status" className="site-container min-h-[70vh] py-12 md:py-16">
      <span className="sr-only">در حال بارگذاری فروشگاه…</span>
      <Skeleton className="mb-5 h-4 w-28" />
      <Skeleton className="mb-9 h-10 w-80 max-w-full" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((id) => (
          <Skeleton key={id} className="aspect-[4/3] rounded-3xl" />
        ))}
      </div>
    </main>
  );
}
