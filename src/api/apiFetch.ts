'use server';

import { cookies } from 'next/headers';

const BASE = process.env.NEXT_PUBLIC_WEBSERVER_URL;

export default async function apiFetch(path: string, init: RequestInit = {}) {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth_token')?.value;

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

  return fetch(`${BASE}${path}`, {
    ...init,
    headers,
    body: finalBody,
    cache: 'no-store',
  });
}
