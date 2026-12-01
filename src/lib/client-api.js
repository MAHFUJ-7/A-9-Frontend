"use client";

import { API_BASE } from "./api";
import { getBackendToken } from "./auth-token";

export async function authFetch(path, options = {}) {
  const url = `${API_BASE}${path.startsWith("/") ? path : `/${path}`}`;
  const request = (token) =>
    fetch(url, {
      ...options,
      credentials: "omit",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
      cache: options.cache ?? "no-store",
    });

  let token = await getBackendToken();
  let res = await request(token);

  if (res.status === 401) {
    token = await getBackendToken({ force: true });
    if (token) res = await request(token);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const error = new Error(data?.message || `Request failed (${res.status})`);
    error.status = res.status;
    error.data = data;
    throw error;
  }
  return data;
}
