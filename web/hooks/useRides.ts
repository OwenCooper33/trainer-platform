"use client";

import { useQuery } from "@tanstack/react-query";

import api from "@lib/api";

export interface RideSample {
  id: number;
  ts_offset_s: number;
  power?: number | null;
  hr?: number | null;
  cadence?: number | null;
}

export interface Ride {
  id: number;
  duration_s: number;
  tss: number;
  if_value: number;
  np: number;
  source: string;
  start_time: string;
  samples?: RideSample[];
}

export const useRides = () => {
  return useQuery({
    queryKey: ["rides"],
    queryFn: async () => {
      const { data } = await api.get<Ride[]>("/rides");
      return data;
    }
  });
};
