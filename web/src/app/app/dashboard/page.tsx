"use client";

import Link from "next/link";

import { useUser } from "@hooks/useUser";
import { useWorkouts } from "@hooks/useWorkouts";
import { useRides } from "@hooks/useRides";
import WorkoutCard from "@components/WorkoutCard";

export default function DashboardPage() {
  const { data: user } = useUser();
  const { data: workouts } = useWorkouts();
  const { data: rides } = useRides();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Welcome back{user ? `, ${user.email}` : ""}</h2>
        <p className="text-zinc-400">Here's what's on deck.</p>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        <Stat label="Upcoming Workouts" value={workouts?.length ?? 0} href="/app/workouts" />
        <Stat label="Recent Rides" value={rides?.length ?? 0} href="/app/rides" />
        <Stat label="Average TSS" value={Math.round((rides?.[0]?.tss ?? 0) * 100) / 100} href="/app/rides" />
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">Latest Workouts</h3>
          <Link className="text-sm text-blue-400" href="/app/workouts">
            View all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {workouts && workouts.length > 0 ? (
            workouts.slice(0, 2).map((workout) => <WorkoutCard key={workout.id} workout={workout} />)
          ) : (
            <p className="text-sm text-zinc-400">No workouts yet</p>
          )}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value, href }: { label: string; value: number; href: string }) {
  return (
    <Link href={href} className="rounded border border-slate-800 bg-slate-900 p-4">
      <p className="text-sm text-zinc-400">{label}</p>
      <p className="text-3xl font-bold">{value}</p>
    </Link>
  );
}
