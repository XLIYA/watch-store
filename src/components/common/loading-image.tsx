"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { useHydrated } from "@/hooks/use-hydrated";

/** Keep the image discoverable in HTML and show progress only while it is missing. */
export function LoadingImage({ src, alt, ...props }: ImageProps) {
  const hydrated = useHydrated();
  const [settled, setSettled] = useState<ImageProps["src"]>();
  return (
    <>
      {hydrated && settled !== src && (
        <span className="pointer-events-none absolute inset-0 grid place-items-center" role="status">
          <span className="size-6 rounded-full border-2 border-forest/20 border-t-forest motion-safe:animate-spin" />
          <span className="sr-only">در حال دریافت تصویر…</span>
        </span>
      )}
      <Image
        {...props}
        src={src}
        alt={alt}
        onLoad={(event) => {
          setSettled(src);
          props.onLoad?.(event);
        }}
        onError={(event) => {
          setSettled(src);
          props.onError?.(event);
        }}
      />
    </>
  );
}
