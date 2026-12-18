import { endpoints } from "@/config/api";
import { apiClient, authClient, endSession } from "@/services/api/api-client";

export interface AdminLoginCredentials { username: string; password: string }
export interface AdminSession { user: { username: string; name: string; role: "admin" } }

// A boolean hint avoids probing the session for every guest on a cached page.
// The API and admin proxy independently validate the HttpOnly cookies.
const sessionHint = "watch-store-session-hint";

export function hasSessionHint() {
  try {
    return localStorage.getItem(sessionHint) === "1";
  } catch {
    return true;
  }
}

export function setSessionHint(active: boolean) {
  try {
    if (active) localStorage.setItem(sessionHint, "1");
    else localStorage.removeItem(sessionHint);
  } catch {
    // Storage can be disabled independently of cookies.
  }
}

export function removeLegacyTokens() {

  try {
    localStorage.removeItem("watch-store-admin-access-token");
    localStorage.removeItem("watch-store-admin-refresh-token");
  } catch {
    
  }
}

export async function loginAdmin(credentials: AdminLoginCredentials): Promise<AdminSession> {
  removeLegacyTokens();
  const { data } = await authClient.post<AdminSession>(endpoints.auth.login, credentials);
  setSessionHint(true);
  return data;
}
export async function getAdminSession(signal?: AbortSignal): Promise<AdminSession> {
  const { data } = await apiClient.get<AdminSession>(endpoints.auth.session, { requiresAuth: true, signal });
  setSessionHint(true);
  return data;
}
export const logoutAdmin = endSession;
