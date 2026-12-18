import { SiteFooter } from "@/components/layout/site-footer";
import { StoreHeader } from "@/components/layout/store-header";

interface StoreLayoutProps {
    children: React.ReactNode;
}

export default function StoreLayout({
    children,
}: StoreLayoutProps) {
    return (
        <div className="flex min-h-screen flex-col">
            <StoreHeader />

            <div className="flex-1">
                {children}
            </div>

            <SiteFooter />
        </div>
    );
}
