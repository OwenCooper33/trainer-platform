"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { login } from "@lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("test@example.com");
  const [password, setPassword] = useState("password");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(email, password);
      router.push("/app/dashboard");
    } catch (err) {
      console.error(err);
      setError("Unable to login. Check credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 rounded border border-slate-800 bg-slate-900 p-8">
        <h1 className="text-2xl font-semibold">Login</h1>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <input
          className="w-full rounded border border-slate-800 bg-slate-950 px-3 py-2"
          value={email}
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          className="w-full rounded border border-slate-800 bg-slate-950 px-3 py-2"
          value={password}
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <button
          disabled={loading}
          className="w-full rounded bg-blue-600 px-3 py-2 font-semibold disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
        <p className="text-center text-sm text-zinc-400">
          Need an account? <Link className="text-blue-400" href="/signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
}
