"use client";

import { FormEvent, useState } from "react";

export default function SettingsPage() {
  const [ftp, setFtp] = useState("250");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setMessage(`Saved FTP ${ftp}w (placeholder)`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Settings</h2>
        <p className="text-sm text-zinc-400">Manage training zones and integrations.</p>
      </div>
      <form onSubmit={handleSubmit} className="max-w-md space-y-4 rounded border border-slate-800 bg-slate-900 p-6">
        <label className="block text-sm font-medium">FTP</label>
        <input
          value={ftp}
          onChange={(e) => setFtp(e.target.value)}
          className="w-full rounded border border-slate-800 bg-slate-950 px-3 py-2"
        />
        <button className="rounded bg-blue-600 px-4 py-2 font-semibold">Save</button>
        {message && <p className="text-sm text-green-400">{message}</p>}
      </form>
    </div>
  );
}
