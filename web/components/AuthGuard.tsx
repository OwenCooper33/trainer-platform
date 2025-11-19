"use client";

import { PropsWithChildren, useEffect } from "react";
import { useRouter } from "next/navigation";

import { useUser } from "@hooks/useUser";

export default function AuthGuard({ children }: PropsWithChildren) {
  const router = useRouter();
  const { data, isLoading, isError } = useUser();

  useEffect(() => {
    if (!isLoading && (!data || isError)) {
      router.replace("/login");
    }
  }, [data, isError, isLoading, router]);

  if (isLoading) {
    return <div className="p-6 text-sm text-zinc-300">Loading account...</div>;
  }

  if (!data) {
    return null;
  }

  return <>{children}</>;
}
