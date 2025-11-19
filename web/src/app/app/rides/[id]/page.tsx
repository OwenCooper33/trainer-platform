"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import api from "@lib/api";
import RideChart from "@components/RideChart";
import { Ride } from "@hooks/useRides";

export default function RideDetailPage() {
  const params = useParams<{ id: string }>();
  const rideId = params?.id;
  const { data, isLoading } = useQuery({
    queryKey: ["ride", rideId],
    queryFn: async () => {
      const { data } = await api.get<Ride>(`/rides/${rideId}`);
      return data;
    },
    enabled: Boolean(rideId)
  });

  if (isLoading) return <p>Loading ride...</p>;
  if (!data) return <p>Ride not found.</p>;

  return (
    <div className="space-y-6">
      <div className="rounded border border-slate-800 bg-slate-900 p-4">
        <h2 className="text-2xl font-bold">Ride #{data.id}</h2>
        <p className="text-sm text-zinc-400">
          {new Date(data.start_time).toLocaleString()} · {(data.duration_s / 60).toFixed(1)} min
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <Stat label="TSS" value={data.tss.toFixed(1)} />
          <Stat label="IF" value={data.if_value.toFixed(2)} />
          <Stat label="NP" value={data.np.toFixed(0)} />
        </div>
      </div>
      <div className="rounded border border-slate-800 bg-slate-900 p-4">
        <h3 className="mb-4 text-lg font-semibold">Power</h3>
        <RideChart samples={data.samples || []} />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase text-zinc-500">{label}</p>
      <p className="text-2xl font-semibold">{value}</p>
    </div>
  );
}
