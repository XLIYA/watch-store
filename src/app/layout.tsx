import { brand } from "@/config/brand";
import { ThemeProvider } from "next-themes";
import type { Metadata } from "next";

import localFont from "next/font/local";
import { Cormorant_Garamond, Geist_Mono } from "next/font/google";

import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { QueryProvider } from "@/providers/query-provider";
import { StoreProvider } from "@/store/store-provider";

import "@fontsource-variable/estedad/wght.css";
import "./globals.css";

// Preload only the two subsets used above the fold. Fontsource still provides
// extended Latin and Vietnamese on demand.
const estedadArabic = localFont({
  src: "../../node_modules/@fontsource-variable/estedad/files/estedad-arabic-wght-normal.woff2",
  variable: "--font-estedad-arabic",
  weight: "100 900",
  adjustFontFallback: false,
});
const estedadLatin = localFont({
  src: "../../node_modules/@fontsource-variable/estedad/files/estedad-latin-wght-normal.woff2",
  variable: "--font-estedad-latin",
  weight: "100 900",
  adjustFontFallback: false,
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  preload: false,
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  preload: false,
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: brand.title, template: `%s | ${brand.title}` },
  icons: { icon: brand.mark, apple: brand.mark },
  description: brand.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="fa" dir="rtl" className={`${estedadLatin.variable} ${estedadArabic.variable}`}>
      <body className={`${cormorant.variable} ${geistMono.variable}`}>
        {/*
         * هدف:
         * فراهم‌کردن Providerهای اصلی پروژه برای تمام صفحات.
         *
         * محل استفاده:
         * RootLayout کل Application.
         *
         * نحوه کار:
         * StoreProvider مسئول Redux و Client State مثل Cart است.
         * QueryProvider مسئول Server State، Cache و درخواست‌های API است.
         * TooltipProvider نیز Context مربوط به Tooltipهای shadcn را فراهم می‌کند.
         */}
        <ThemeProvider
          attribute="class"
          storageKey="watch-store-theme"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <StoreProvider>
            <QueryProvider>
              <TooltipProvider>{children}</TooltipProvider>
            </QueryProvider>
          </StoreProvider>

          <Toaster position="top-center" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
