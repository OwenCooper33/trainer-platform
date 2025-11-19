"use client";

import { ReactNode } from "react";

import AppShell from "@components/Layout/AppShell";
import AuthGuard from "@components/AuthGuard";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell>
      <AuthGuard>{children}</AuthGuard>
    </AppShell>
  );
}
