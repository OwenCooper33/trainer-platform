"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { PropsWithChildren, useMemo, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { clearToken } from "@lib/auth";

const navItems = [
  { href: "/app/dashboard", label: "Dashboard" },
  { href: "/app/workouts", label: "Workouts" },
  { href: "/app/rides", label: "Rides" },
  { href: "/app/settings", label: "Settings" }
];

export default function AppShell({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const router = useRouter();
  const [client] = useState(() => new QueryClient());

  const active = useMemo(() => pathname, [pathname]);

  const handleLogout = () => {
    clearToken();
    router.push("/login");
  };

  return (
    <QueryClientProvider client={client}>
      <div className="min-h-screen flex bg-slate-950">
        <aside className="w-60 border-r border-slate-800 p-4">
          <h1 className="text-xl font-bold mb-6">Trainer Platform</h1>
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded px-3 py-2 text-sm transition-colors ${
                  active?.startsWith(item.href)
                    ? "bg-blue-600 text-white"
                    : "text-zinc-300 hover:bg-slate-800"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            onClick={handleLogout}
            className="mt-6 w-full rounded bg-red-600 px-3 py-2 text-sm font-semibold"
          >
            Logout
          </button>
        </aside>
        <main className="flex-1 p-8 bg-slate-900">{children}</main>
      </div>
    </QueryClientProvider>
  );
}
