import Link from "next/link";

async function fetchHealth() {
  const res = await fetch(process.env.NEXT_PUBLIC_API_URL?.replace("/api", "/health") || "http://localhost:8000/health", {
    cache: "no-store"
  });
  if (!res.ok) {
    return { status: "unknown" };
  }
  return res.json();
}

export default async function LandingPage() {
  const health = await fetchHealth();

  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gradient-to-b from-slate-950 to-slate-900 px-4 text-center">
      <p className="text-sm text-green-400">API status: {health.status ?? "unknown"}</p>
      <h1 className="text-4xl font-bold">Build smarter training cycles</h1>
      <p className="max-w-xl text-lg text-zinc-400">
        Trainer Platform pairs custom workouts, ride analytics, and calendar planning for
        cyclists chasing their next breakthrough.
      </p>
      <div className="flex gap-4">
        <Link className="rounded bg-blue-600 px-5 py-2 font-semibold" href="/signup">
          Get Started
        </Link>
        <Link className="rounded border border-blue-500 px-5 py-2" href="/login">
          Login
        </Link>
      </div>
    </section>
  );
}
