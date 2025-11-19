const TOKEN_KEY = "trainer_token";
const TOKEN_COOKIE = "trainer_token";

const isBrowser = () => typeof window !== "undefined";

export const getToken = (): string | null => {
  if (isBrowser()) {
    return localStorage.getItem(TOKEN_KEY);
  }
  return null;
};

export const setToken = (token: string) => {
  if (isBrowser()) {
    localStorage.setItem(TOKEN_KEY, token);
    document.cookie = `${TOKEN_COOKIE}=${token}; path=/; max-age=${60 * 60 * 24}; samesite=lax`;
  }
};

export const clearToken = () => {
  if (isBrowser()) {
    localStorage.removeItem(TOKEN_KEY);
    document.cookie = `${TOKEN_COOKIE}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; samesite=lax`;
  }
};
