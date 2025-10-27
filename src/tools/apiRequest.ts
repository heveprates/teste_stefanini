export type HttpMethod =
    | "GET"
    | "POST"
    | "PUT"
    | "PATCH"
    | "DELETE"
    | "OPTIONS"
    | "HEAD";

export interface FetchOptions {
  method?: HttpMethod;
  query?: URLSearchParams | Record<string, string | number | boolean | undefined | null>;
  body?: unknown;
  headers?: Record<string, string>;
  next?: { revalidate?: number };
  cache?: RequestCache;
}

function getBaseUrl() {
  return (
      process.env.NEXT_PUBLIC_APP_URL ||
      process.env.APP_URL ||
      "http://localhost:3000"
  );
}

function buildQuery(query?: FetchOptions["query"]): string {
  if (!query) return "";
  if (query instanceof URLSearchParams) {
    const qs = query.toString();
    return qs ? `?${qs}` : "";
  }
  const params = new URLSearchParams();
  for (const [key, val] of Object.entries(query)) {
    if (val === undefined || val === null) continue;
    params.append(key, String(val));
  }
  return buildQuery(params);
}

export async function apiRequest<T>(
    path: string,
    options: FetchOptions = {}
): Promise<T> {
  const baseUrl = getBaseUrl();
  const query = buildQuery(options.query);
  const url = `${baseUrl}${path}${query}`;

  const headers: Record<string, string> = {
    "content-type": "application/json",
    ...(options.headers ?? {}),
  };

  const init: RequestInit & { next?: { revalidate?: number } } = {
    method: options.method ?? "GET",
    headers,
    next: options.next,
    cache: options.cache ?? "no-store",
  };

  if (options.body !== undefined && options.method !== "GET") {
    init.body =
        typeof options.body === "string"
            ? options.body
            : JSON.stringify(options.body);
  }

  const res = await fetch(url, init);

  let data: any;
  try {
    if (res.status !== 204) data = await res.json();
  } catch {
    data = undefined;
  }

  if (!res.ok) {
    const message =
        (data && data.error) ||
        `Request failed (${res.status}) at ${path}`;
    throw new Error(message);
  }

  return data as T;
}
