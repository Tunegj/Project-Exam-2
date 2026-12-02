import type { LoginResponse } from "@/types/auth";

const USER_KEY = "holidaze-user";

/**
 * Saves the logged in user, including the token, in localStorage.
 * @param user - the user from the login response
 */
export function saveUser(user: LoginResponse): void {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

/**
 * Reads the logged in user from localStorage
 * @returns The user, or null if nobody is logged in or the data is broken.
 */
export function getUser(): LoginResponse | null {
  const stored = localStorage.getItem(USER_KEY);
  if (!stored) return null;

  try {
    return JSON.parse(stored) as LoginResponse;
  } catch {
    localStorage.removeItem(USER_KEY);
    return null;
  }
}

/**
 * Removes the user from localStorage (used when logging out).
 */
export function clearUser(): void {
  localStorage.removeItem(USER_KEY);
}
