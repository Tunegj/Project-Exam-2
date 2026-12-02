"use client";

import { clearUser, getUser, saveUser } from "@/lib/storage";
import type { LoginResponse } from "@/types/auth";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type AuthContextValue = {
  user: LoginResponse | null;
  isReady: boolean;
  login: (user: LoginResponse) => void;
  logout: () => void;
  updateUser: (changes: Partial<LoginResponse>) => void;
};

type AuthProviderProps = {
  children: ReactNode;
};

const AuthContext = createContext<AuthContextValue | null>(null);

/**
 * Shares the logged in user with the whole app.
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<LoginResponse | null>(null);
  const [isReady, setIsReady] = useState(false);

  // Read localStorage after mount, because it doesn't exist on the server.
  useEffect(() => {
    setUser(getUser());
    setIsReady(true);
  }, []);

  function login(newUser: LoginResponse) {
    saveUser(newUser);
    setUser(newUser);
  }

  function logout() {
    clearUser();
    setUser(null);
  }

  function updateUser(changes: Partial<LoginResponse>) {
    setUser((prev) => {
      if (!prev) return prev;
      const updatedUser = { ...prev, ...changes };
      saveUser(updatedUser);
      return updatedUser;
    });
  }

  return (
    <AuthContext.Provider value={{ user, isReady, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Gives any component the logged in user plus login, logout and updateUser.
 * @throws If used outside AuthProvider
 */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
