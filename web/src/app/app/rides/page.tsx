"use client";

import Link from "next/link";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import api from "@lib/api";
import { useRides } from "@hooks/useRides";

export default function RidesPage() {
  const { data, isLoading } = useRides();
  const qc = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    setUploading(true);
    try {
      await api.post("/rides/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setFile(null);
      qc.invalidateQueries({ queryKey: ["rides"] });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold">Rides</h2>
          <p className="text-sm text-zinc-400">Analyze uploads from outdoor or smart-trainer sessions.</p>
        </div>
        <div className="flex gap-2">
          <input
            type="file"
            accept=".fit"
            onChange={(event) => setFile(event.target.files?.[0] || null)}
            className="text-sm text-zinc-300"
          />
          <button
            className="rounded bg-blue-600 px-4 py-2 text-sm"
            onClick={handleUpload}
            disabled={!file || uploading}
          >
            {uploading ? "Uploading..." : "Upload FIT"}
          </button>
        </div>
      </header>

      {isLoading ? (
        <p>Loading rides...</p>
      ) : data && data.length > 0 ? (
        <div className="grid gap-3">
          {data?.map((ride) => (
            <Link key={ride.id} href={`/app/rides/${ride.id}`} className="rounded border border-slate-800 bg-slate-900 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Ride #{ride.id}</h3>
                  <p className="text-sm text-zinc-400">
                    {new Date(ride.start_time).toLocaleString()} · {(ride.duration_s / 60).toFixed(1)} min
                  </p>
                </div>
                <div className="text-right text-sm text-zinc-400">
                  <p>TSS {ride.tss.toFixed(1)}</p>
                  <p>IF {ride.if_value.toFixed(2)}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-sm text-zinc-400">No rides uploaded yet.</p>
      )}
    </div>
  );
}
