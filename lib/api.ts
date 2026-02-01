import { BASE_URL } from "./config";

type RequestOptions = RequestInit & {
  params?: Record<string, string>;
};

/**
 * Gọi API với BASE URL
 */
export async function api<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { params, ...init } = options;

  let url = `${BASE_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
  if (params && Object.keys(params).length > 0) {
    const search = new URLSearchParams(params).toString();
    url += `?${search}`;
  }

  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init.headers,
    },
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }

  const text = await res.text();
  if (!text) return {} as T;
  return JSON.parse(text) as T;
}

/**
 * Gọi endpoint hello-world
 */
export async function getHelloWorld(): Promise<{ message: string }> {
  return api<{ message: string }>("/hello-world");
}
