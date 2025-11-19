import api from "@lib/api";
import { clearToken, getToken, setToken } from "@lib/token";

export const signup = async (email: string, password: string) => {
  const { data } = await api.post("/auth/signup", { email, password });
  setToken(data.access_token);
  return data;
};

export const login = async (email: string, password: string) => {
  const { data } = await api.post("/auth/login", { email, password });
  setToken(data.access_token);
  return data;
};
export { getToken, setToken, clearToken };
