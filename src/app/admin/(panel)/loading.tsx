import { Skeleton } from "@/components/ui/skeleton";

export default function PanelLoading() {
  return (
    <div role="status" className="space-y-5 p-6">
      <span className="sr-only">در حال بارگذاری پنل…</span>
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-12" />
      <Skeleton className="h-72" />
    </div>
  );
}
