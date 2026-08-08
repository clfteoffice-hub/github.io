const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Short timeout so server-side prerendering/static export doesn't hang when
// no API server is reachable (e.g. during `next build` / GitHub Pages).
const FETCH_TIMEOUT_MS = 4000;

export class ApiError extends Error {
  status: number;
  constructor(message: string, status = 500) {
    super(message);
    this.status = status;
  }
}

async function fetchWithTimeout(input: RequestInfo | URL, init: RequestInit = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function api<T = any>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('vtiltc_token') : null;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>)
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetchWithTimeout(`${API_URL}${path}`, { ...options, headers });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new ApiError(data.message || 'Request failed.', res.status);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export async function uploadFile(file: File, category = 'images'): Promise<any> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('vtiltc_token') : null;
  const form = new FormData();
  form.append('file', file);
  form.append('category', category);

  const res = await fetchWithTimeout(`${API_URL}/media`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: form
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new ApiError(data.message || 'Upload failed.', res.status);
  }
  return res.json();
}

export default API_URL;
