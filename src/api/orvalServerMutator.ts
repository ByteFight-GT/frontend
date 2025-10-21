import { ApiError } from '@/app/types/api-error';
import { ProblemDetail } from '@/app/types/problem-detail';

const BASE = process.env.NEXT_PUBLIC_WEBSERVER_URL ?? '';

function abs(u: string) {
  if (u.startsWith('http://') || u.startsWith('https://')) return u;
  return `${BASE}${u}`;
}

const isBrowser = () =>
  typeof window !== 'undefined' && typeof document !== 'undefined';

async function resolveToken(): Promise<string | null> {
  try {
    if (isBrowser()) {
      const { createClient } = await import('@/utils/client');
      const supabase = createClient();
      const { data } = await supabase.auth.getSession();
      return data.session?.access_token ?? null;
    } else {
      const [{ cookies }, { createServerClient }] = await Promise.all([
        import('next/headers'),
        import('@supabase/ssr'),
      ]);

      const cookieStore = await cookies();
      const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
          cookies: {
            getAll: () => cookieStore.getAll(),
            setAll: () => { },
          },
        }
      );

      const { data } = await supabase.auth.getSession();
      return data.session?.access_token ?? null;
    }
  } catch {
  }
  return null;
}

export async function orvalServerMutator<T>(
  url: string,
  init: RequestInit = {},
): Promise<T> {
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

  console.log(res)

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
