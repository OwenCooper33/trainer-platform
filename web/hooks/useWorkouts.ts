"use client";

import { useQuery } from "@tanstack/react-query";

import api from "@lib/api";

export interface Workout {
  id: number;
  name: string;
  focus: string;
  duration_s: number;
  tss_est: number;
  structure_json: Record<string, unknown>;
}

export const useWorkouts = () => {
  return useQuery({
    queryKey: ["workouts"],
    queryFn: async () => {
      const { data } = await api.get<Workout[]>("/workouts");
      return data;
    }
  });
};
