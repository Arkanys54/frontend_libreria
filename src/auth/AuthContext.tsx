import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { AuthResponse } from "@/types";
import { clearStoredAuth, getStoredAuth, setStoredAuth } from "@/utils/authStorage";
import * as authService from "@/services/auth";

interface AuthContextValue {
  user: AuthResponse | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (displayName: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthResponse | null>(() => getStoredAuth());

  const value = useMemo<AuthContextValue>(() => {
    function persist(auth: AuthResponse) {
      setStoredAuth(auth);
      setUser(auth);
    }

    return {
      user,
      isAuthenticated: user !== null,
      async login(email, password) {
        persist(await authService.login(email, password));
      },
      async register(displayName, email, password) {
        persist(await authService.register(displayName, email, password));
      },
      logout() {
        clearStoredAuth();
        setUser(null);
      },
    };
  }, [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider.");
  }
  return context;
}
