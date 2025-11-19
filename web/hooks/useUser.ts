"use client";

import { useQuery } from "@tanstack/react-query";

import api from "@lib/api";
import { getToken } from "@lib/auth";

export interface User {
  id: number;
  email: string;
  created_at?: string;
}

export const useUser = () => {
  const enabled = typeof window !== "undefined" && Boolean(getToken());
  return useQuery({
    queryKey: ["current-user"],
    queryFn: async () => {
      const { data } = await api.get<User>("/auth/me");
      return data;
    },
    enabled
  });
};
