import { Skeleton } from "@/components/ui/skeleton";

export default function ProductLoading() {
  return (
    <main role="status">
      <span className="sr-only">در حال دریافت مشخصات ساعت…</span>
      <div className="site-container flex h-12 items-center">
        <Skeleton className="h-4 w-52" />
      </div>
      <div className="site-container grid items-start gap-8 py-10 lg:grid-cols-2 lg:py-16">
        <Skeleton className="aspect-[4/5]" />
        <div className="space-y-6">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-4/5" />
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    </main>
  );
}
