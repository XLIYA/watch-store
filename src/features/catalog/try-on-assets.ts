import "server-only";
import config from "@/config/try-on.json";
import { getCatalog } from "@/services/catalog.service";

export type WatchPlacement = {
  x: number;
  y: number;
  width: number;
  rotation: number;
};
export type WatchImageBounds = {
  x: number;
  y: number;
  width: number;
  height: number;
  aspect: number;
};

/** تصاویر با نگاشت صریح نام فایل به شناسهٔ محصول متصل می‌شوند؛ شمارهٔ ترتیبی عکس نباید قیمت یا لینک محصول دیگری را نمایش دهد. */
export async function getTryOnAssets() {
  const { products } = await getCatalog();
  const byId = new Map(products.map((product) => [product.id, product]));
  const files = Object.keys(config.watchProducts);
  const productIds = config.watchProducts as Record<string, number>;
  const candidates = [
    ...new Map(
      files
        // ترتیب طبیعی نام‌ها، عکس ۱۰ را پس از ۹ نگه می‌دارد نه کنار عکس ۱.
        .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
        .filter(
          (name) =>
            /\.(png|webp)$/i.test(name) &&
            Number.isSafeInteger(productIds[name]) &&
            productIds[name] > 0,
        )
        .map((name) => [productIds[name], name]),
    ).entries(),
  ];
  const overrides = config.products as Record<string, Partial<WatchPlacement>>;
  const items = candidates.flatMap(([id, file]) => {
    const product = byId.get(id);
    if (!product) return [];
    return [{
      product,
      image: `/images/try-on/watches/${file}`,
      bounds: (config.imageBounds as Record<string, WatchImageBounds>)[file],
      placement: { ...config.placement, ...overrides[String(id)] },
    }];
  });
  return {
    wristImage: config.wristImage,
    aspectRatio: config.wristAspectRatio,
    items,
  };
}
