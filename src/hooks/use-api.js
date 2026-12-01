"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { authFetch } from "@/lib/client-api";

/**
 * Small data-fetching hook for dashboard screens. `path` may be null to pause
 * the request until the screen knows what it needs.
 */
export function useApi(path) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(Boolean(path));
  const controllerRef = useRef(null);
  const [version, setVersion] = useState(0);

  const refetch = useCallback(() => setVersion((value) => value + 1), []);

  useEffect(() => {
    if (!path) {
      setLoading(false);
      return;
    }

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setLoading(true);
    setError(null);

    authFetch(path, { signal: controller.signal })
      .then((result) => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch((err) => {
        if (controller.signal.aborted || err.name === "AbortError") return;
        setError(err);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [path, version]);

  return { data, error, loading, refetch, setData };
}
