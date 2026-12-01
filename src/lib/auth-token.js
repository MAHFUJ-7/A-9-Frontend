let cachedToken = null;
let cachedAt = 0;
let inflight = null;

const TTL = 5 * 60 * 1000;

export function clearAuthCache() {
  cachedToken = null;
  cachedAt = 0;
  inflight = null;
}

export async function getBackendToken({ force = false } = {}) {
  if (typeof window === "undefined") return null;
  if (!force && cachedToken && Date.now() - cachedAt < TTL) return cachedToken;
  if (inflight) return inflight;

  inflight = fetch("/api/backend-token", { method: "POST", credentials: "include" })
    .then(async (res) => {
      if (!res.ok) {
        clearAuthCache();
        return null;
      }
      const data = await res.json();
      cachedToken = data?.token || null;
      cachedAt = Date.now();
      return cachedToken;
    })
    .catch(() => {
      clearAuthCache();
      return null;
    })
    .finally(() => {
      inflight = null;
    });

  return inflight;
}

export async function getAuthHeaders(options) {
  const token = await getBackendToken(options);
  return token ? { Authorization: `Bearer ${token}` } : {};
}
