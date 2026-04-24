"use client";

import { useEffect, useState } from "react";

export type StoredUser = {
  id: string;
  email: string;
  name?: string | null;
  role: "ADMIN" | "USER";
};

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("ria_auth_token");
}

export function getStoredUser(): StoredUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("ria_auth_user");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredUser;
  } catch {
    return null;
  }
}

export function useAuth() {
  const [user, setUser] = useState<StoredUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = () => {
      setUser(getStoredUser());
      setToken(getAuthToken());
      setIsLoading(false);
    };

    load();
    const onAuthChanged = () => load();
    window.addEventListener("ria-auth-changed", onAuthChanged as EventListener);
    return () =>
      window.removeEventListener(
        "ria-auth-changed",
        onAuthChanged as EventListener
      );
  }, []);

  return { user, token, isLoading, isAuthenticated: !!user && !!token };
}

