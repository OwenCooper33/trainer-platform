"use client";

import { Workout } from "@hooks/useWorkouts";

export default function WorkoutCard({ workout }: { workout: Workout }) {
  return (
    <div className="rounded border border-slate-800 bg-slate-900/60 p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{workout.name}</h3>
        <span className="text-xs uppercase text-blue-400">{workout.focus}</span>
      </div>
      <p className="text-sm text-zinc-400 mt-2">
        Duration: {Math.round(workout.duration_s / 60)} min · TSS {workout.tss_est}
      </p>
      <pre className="mt-3 text-xs text-zinc-500 bg-slate-950/40 p-2 rounded">
        {JSON.stringify(workout.structure_json, null, 2)}
      </pre>
    </div>
  );
}
