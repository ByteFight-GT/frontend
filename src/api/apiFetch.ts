'use server';

import { ApiError } from '@/app/types/api-error';
import { ProblemDetail } from '@/app/types/problem-detail';
import { createClient } from '@/utils/server';
import { cookies } from 'next/headers';

const BASE = process.env.NEXT_PUBLIC_WEBSERVER_URL;

export default async function apiFetch<T = any>(path: string, init: RequestInit = {}) {
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const token = session?.access_token;

  console.log(path)

  console.log(token)

  const headers = new Headers(init.headers);
  const body = (init as any).body;

  let finalBody = body;
  if (body && !(body instanceof FormData) && typeof body === 'object' && !(body as any).arrayBuffer) {
    if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
    finalBody = JSON.stringify(body);
  }

  if (body instanceof FormData) {
    headers.delete('Content-Type');
  } else if (!headers.has('Content-Type') && finalBody == null) {
    headers.set('Content-Type', 'application/json');
  }

  if (token) headers.set('Authorization', `Bearer ${token}`);

  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers,
    body: finalBody,
    cache: 'no-store',
  });

  if (!res.ok) {
    let problem: ProblemDetail | undefined;
    try {
      problem = await res.json();
    } catch {
      /* ignore */
    }
    throw new ApiError(res.status, problem);
  }

  const ct = res.headers.get('Content-Type') ?? '';
  if (res.status === 204 || !ct.includes('application/json'))
    return undefined as T;

  return (await res.json()) as T;
}
