import { ApiError } from '@/app/types/api-error';
import { ProblemDetail } from '@/app/types/problem-detail';
import { resolveToken } from '@/utils/resolveToken';
import { runFixtures } from '@/api/fixtures';

const BASE = process.env.NEXT_PUBLIC_WEBSERVER_URL ?? '';

function abs(u: string) {
  if (u.startsWith('http://') || u.startsWith('https://')) return u;
  return `${BASE}${u}`;
}

export async function orvalServerMutator<T>(
  url: string,
  init: RequestInit = {},
): Promise<T> {

  // dev only fixtures. enable by setting NEXT_PUBLIC_ENABLED_FIXTURES envvar
  // this does nothing if the var is not set or no fixture handles the request
  const fixture = runFixtures(url, init);
  if (fixture !== undefined) return fixture as T;

  const token = await resolveToken();

  const headers = new Headers(init.headers);
  const raw = (init as any).body;

  let body: BodyInit | undefined = raw;
  const isForm = typeof FormData !== 'undefined' && raw instanceof FormData;
  const isBinary =
    raw instanceof Blob ||
    (typeof ArrayBuffer !== 'undefined' && raw instanceof ArrayBuffer) ||
    (typeof Uint8Array !== 'undefined' && raw instanceof Uint8Array);

  if (raw && !isForm && !isBinary && typeof raw === 'object' && !(raw as any).arrayBuffer) {
    if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
    body = JSON.stringify(raw);
  }
  if (isForm) headers.delete('Content-Type');
  if (!headers.has('Content-Type') && body == null && init.method && init.method !== 'GET') {
    headers.set('Content-Type', 'application/json');
  }
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const res = await fetch(abs(url), { ...init, headers, body, cache: 'no-store' });

  if (!res.ok) {
    let problem: ProblemDetail | undefined;
    try { problem = await res.json(); } catch { }
    throw new ApiError(res.status, problem);
  }

  const ct = res.headers.get('Content-Type') ?? '';
  if (res.status === 204 || !ct.includes('application/json')) {
    return undefined as T;
  }

  return res.json() as Promise<T>;
}
