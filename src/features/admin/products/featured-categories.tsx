"use client";
import { ChevronDown } from "lucide-react";
import { useFeaturedCategoryMutation } from "./mutations";
import { Checkbox } from "@/components/ui/checkbox";

import { useCategories } from "@/features/catalog/use-categories";

import { getApiErrorMessage } from "@/services/api/api-error";

/** انتخاب ادمین در API ذخیره می‌شود؛ checkbox کنترل‌شده تنها با پاسخ موفق تغییر می‌کند تا شکست شبکه انتخاب دروغین نسازد. */
export function FeaturedCategories() {
  const query = useCategories();
  const mutation = useFeaturedCategoryMutation();
  return (
    <details className="surface group p-5">
      <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-medium [&::-webkit-details-marker]:hidden">
        <ChevronDown aria-hidden className="size-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform" />
        انتخاب مجموعه‌های صفحهٔ اصلی
      </summary>
      <p className="mt-4 text-xs leading-6 text-muted-foreground">
        از هر مجموعهٔ انتخاب‌شده، شش محصول جدید در خانه و فروشگاه نمایش داده
        می‌شود.
      </p>
      <div className="mt-4 flex flex-wrap gap-5">
        {query.data?.map((category) => (
          <label key={category.id} className="flex items-center gap-2 text-sm">
            <Checkbox

              className="accent-primary"
              checked={category.featured}
              disabled={mutation.isPending}
              onCheckedChange={(checked) =>
                mutation.mutate({
                  id: category.id,
                  featured: checked === true,
                })
              }
            />
            {category.name}
          </label>
        ))}
      </div>
      {(mutation.isError || query.isError) && (
        <p role="alert" className="mt-3 text-xs text-destructive">
          {getApiErrorMessage(mutation.error || query.error)}
        </p>
      )}
    </details>
  );
}
