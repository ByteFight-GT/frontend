'use server';

import { cookies } from 'next/headers';

const BASE = process.env.NEXT_PUBLIC_WEBSERVER_URL;

export default async function apiFetch(path: string, init: RequestInit = {}) {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;           // <- read JWT from cookie
    const headers = new Headers(init.headers);

    if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
    if (token) headers.set('Authorization', `Bearer ${token}`);

    const res = await fetch(`${BASE}${path}`, { ...init, headers, cache: 'no-store' });
    if (!res.ok) {
        const text = await res.text();
        const err = new Error(text || `HTTP ${res.status}`);
        (err as any).status = res.status;
        throw err;
    }
    return res;
}
