import { LoaderCircle } from "lucide-react";

export function BrandLoader() {
    return (
        <div role="status" className="fixed inset-0 z-[100] flex min-h-dvh items-center justify-center bg-background text-foreground">
            <div className="flex flex-col items-center">
                <p
                    dir="ltr"
                    className="font-heading text-3xl font-medium tracking-[0.2em] sm:text-4xl"
                >
                    WATCH STORE
                </p>

                <LoaderCircle
                    className="mt-7 size-5 text-primary motion-safe:animate-spin"
                    aria-hidden="true"
                />

                <span className="sr-only">
                    در حال بارگذاری
                </span>
            </div>
        </div>
    );
}
