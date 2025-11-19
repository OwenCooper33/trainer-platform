"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import api from "@lib/api";
import WorkoutCard from "@components/WorkoutCard";
import { useWorkouts } from "@hooks/useWorkouts";

export default function WorkoutsPage() {
  const { data, isLoading } = useWorkouts();
  const qc = useQueryClient();
  const [name, setName] = useState("Tempo Booster");
  const mutation = useMutation({
    mutationFn: async () => {
      await api.post("/workouts", {
        name,
        focus: "Endurance",
        duration_s: 3600,
        tss_est: 75,
        structure_json: { steps: ["Warmup", "Main", "Cool"] }
      });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["workouts"] })
  });

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Workouts</h2>
          <p className="text-sm text-zinc-400">Programmed sessions synced from your plan.</p>
        </div>
      </header>

      <form
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          mutation.mutate();
        }}
        className="flex flex-col gap-2 rounded border border-slate-800 bg-slate-900 p-4 md:flex-row"
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 rounded border border-slate-800 bg-slate-950 px-3 py-2"
        />
        <button className="rounded bg-blue-600 px-4 py-2 font-semibold" disabled={mutation.isPending}>
          {mutation.isPending ? "Adding..." : "Add Workout"}
        </button>
      </form>

      {isLoading ? (
        <p>Loading...</p>
      ) : data && data.length > 0 ? (
        <div className="grid gap-4">
          {data.map((workout) => (
            <Link key={workout.id} href={`/app/workouts/${workout.id}`}>
              <WorkoutCard workout={workout} />
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-sm text-zinc-400">No workouts logged yet.</p>
      )}
    </div>
  );
}
