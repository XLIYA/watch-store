import { cookies } from "next/headers";
import cookieNames from "../../../shared/auth-cookies.json";
import { SiteHeader } from "./site-header";

export async function StoreHeader() {
  // Only a hint for the public header. The API still verifies each admin session.
  return <SiteHeader hasAccessCookie={(await cookies()).has(cookieNames.access)} />;
}
