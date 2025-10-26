import { resolveToken } from '@/utils/resolveToken';
import { supabase } from '@/utils/supabase';
import { fetchUtils } from 'react-admin';

export const httpClient: typeof fetchUtils.fetchJson = async (url, options = {}) => {
  const opts = { ...options, headers: new Headers(options.headers || {}) };

  const token = await resolveToken();

  if (token) (opts.headers as Headers).set('Authorization', `Bearer ${token}`);
  (opts.headers as Headers).set('Content-Type', 'application/json');

  return fetchUtils.fetchJson(url, opts);
};
