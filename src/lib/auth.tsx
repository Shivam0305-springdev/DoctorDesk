import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { api, tokenStore } from "./api/client";
import type { ClinicUser } from "./api/types";

const USER_KEY = "doctordesk.user";
interface AuthState { user: ClinicUser | null; login: (email: string, password: string) => Promise<void>; logout: () => Promise<void> }
const AuthContext = createContext<AuthState>({ user: null, login: async () => {}, logout: async () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<ClinicUser | null>(null);
  useEffect(() => {
    try { const raw = window.localStorage.getItem(USER_KEY); if (raw && tokenStore.get()) setUser(JSON.parse(raw) as ClinicUser); } catch { /* ignore */ }
  }, []);
  const login = async (email: string, password: string) => {
    const tokens = await api.login(email, password);
    tokenStore.set(tokens.accessToken);
    window.localStorage.setItem(USER_KEY, JSON.stringify(tokens.user));
    setUser(tokens.user);
  };
  const logout = async () => {
    try { await api.logout(); } finally { tokenStore.clear(); window.localStorage.removeItem(USER_KEY); setUser(null); }
  };
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
export const isLoggedIn = () => typeof window !== "undefined" && !!tokenStore.get();
