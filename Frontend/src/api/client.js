// One small fetch wrapper for the whole app.
//
//   const data = await api.get("/venues");                 -> the `data` of the response
//   const { data, meta } = await api.request("/venues", { withMeta: true });
//   await api.post("/bookings", formData);                 -> FormData is sent as multipart
//
// The access token lives in memory only (never in localStorage).
// The refresh token is an httpOnly cookie the browser sends to /auth/refresh by itself.
// When a request answers 401, we refresh the token once and send the request again.

const BASE_URL = `${import.meta.env.VITE_API_URL ?? ""}/api/v1`;

let accessToken = null;
let refreshing = null; // the refresh request that is running now (shared by all callers)
let onSessionExpired = () => {};

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export const setAccessToken = (token) => {
  accessToken = token;
};

// AuthProvider registers what to do when the session can't be refreshed (log out).
export const setSessionExpiredHandler = (handler) => {
  onSessionExpired = handler;
};

// POST /auth/refresh -> a new access token (null when there is no valid session)
export function refreshAccessToken() {
  if (!refreshing) {
    refreshing = fetch(`${BASE_URL}/auth/refresh`, { method: "POST", credentials: "include" })
      .then(async (res) => (res.ok ? (await res.json()).data.token : null))
      .catch(() => null)
      .then((token) => {
        accessToken = token;
        refreshing = null;
        return token;
      });
  }
  return refreshing;
}

async function send(path, { method = "GET", body, query } = {}) {
  const url = new URL(`${BASE_URL}${path}`, window.location.origin);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, value);
  }

  const isForm = body instanceof FormData;
  const headers = {};
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  if (body !== undefined && !isForm) headers["Content-Type"] = "application/json";

  try {
    return await fetch(url, {
      method,
      headers,
      credentials: "include",
      body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("Can't reach the server. Check your connection and try again.", 0);
  }
}

export async function request(path, options = {}) {
  let res = await send(path, options);

  // expired access token -> refresh once and try again (not for the auth pages themselves)
  if (res.status === 401 && accessToken && !path.startsWith("/auth/")) {
    const token = await refreshAccessToken();
    if (!token) {
      onSessionExpired();
      throw new ApiError("Your session has expired. Please sign in again.", 401);
    }
    res = await send(path, options);
  }

  if (res.status === 204) return null;

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    const message = json?.error?.message || "Something went wrong. Please try again.";
    throw new ApiError(message, res.status);
  }
  return options.withMeta ? { data: json.data, meta: json.meta } : json.data;
}

// Loads every page of a list endpoint and joins the items.
// pick(data) returns the array inside one page, e.g. (d) => d.bookings
export async function getAllPages(path, pick, query = {}) {
  const items = [];
  let page = 1;
  let totalPages;
  do {
    const { data, meta } = await request(path, { query: { ...query, page, limit: 50 }, withMeta: true });
    items.push(...pick(data));
    totalPages = meta?.totalPages ?? 1;
    page += 1;
  } while (page <= totalPages);
  return items;
}

export const api = {
  request,
  get: (path, query) => request(path, { query }),
  post: (path, body) => request(path, { method: "POST", body }),
  patch: (path, body) => request(path, { method: "PATCH", body }),
  delete: (path, body) => request(path, { method: "DELETE", body }),
};
