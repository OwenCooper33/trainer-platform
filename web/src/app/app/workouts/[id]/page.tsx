"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import api from "@lib/api";
import WorkoutCard from "@components/WorkoutCard";
import { Workout } from "@hooks/useWorkouts";

export default function WorkoutDetailPage() {
  const params = useParams<{ id: string }>();
  const workoutId = params?.id;

  const { data, isLoading, error } = useQuery({
    queryKey: ["workout", workoutId],
    queryFn: async () => {
      const { data } = await api.get<Workout>(`/workouts/${workoutId}`);
      return data;
    },
    enabled: Boolean(workoutId)
  });

  if (isLoading) return <p>Loading workout...</p>;
  if (error || !data) return <p>Workout not found.</p>;

  return (
    <div className="space-y-4">
      <WorkoutCard workout={data} />
      <button className="rounded bg-green-600 px-4 py-2">Schedule Workout</button>
    </div>
  );
}
