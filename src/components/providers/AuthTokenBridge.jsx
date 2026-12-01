"use client";

import { useEffect } from "react";
import { useSession } from "@/lib/auth-client";
import { getBackendToken, clearAuthCache } from "@/lib/auth-token";

export default function AuthTokenBridge() {
  const { data } = useSession();

  useEffect(() => {
    if (data?.user) {
      getBackendToken().catch(() => {});
    } else if (data) {
      clearAuthCache();
    }
  }, [data]);

  return null;
}
