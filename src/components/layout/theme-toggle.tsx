"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useHydrated } from "@/hooks/use-hydrated";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useHydrated();
  const dark = hydrated && resolvedTheme === "dark";
  const label = !hydrated ? "تغییر ظاهر" : dark ? "فعال کردن حالت روشن" : "فعال کردن حالت تاریک";

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="grid size-9 shrink-0 place-items-center rounded-full border border-current/20 bg-background text-forest transition-colors hover:border-gold hover:bg-secondary sm:size-10 dark:border-gold/35 dark:bg-gold/10 dark:text-gold-light dark:hover:bg-gold/20"
    >
      <Moon aria-hidden className="size-[18px] dark:hidden" strokeWidth={1.6} />
      <Sun aria-hidden className="hidden size-[18px] dark:block" strokeWidth={1.6} />
    </button>
  );
}
