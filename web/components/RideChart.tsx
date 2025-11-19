"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import { RideSample } from "@hooks/useRides";

interface Props {
  samples: RideSample[];
}

export default function RideChart({ samples }: Props) {
  if (!samples?.length) {
    return <div className="text-sm text-zinc-400">No samples yet.</div>;
  }
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={samples}>
          <defs>
            <linearGradient id="power" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="ts_offset_s" stroke="#94a3b8" tickFormatter={(v) => `${v}s`} />
          <YAxis stroke="#94a3b8" />
          <Tooltip contentStyle={{ background: "#020617", border: "1px solid #0f172a" }} />
          <Area type="monotone" dataKey="power" stroke="#38bdf8" fillOpacity={1} fill="url(#power)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
