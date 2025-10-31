const isBrowser = () =>
  typeof window !== 'undefined' && typeof document !== 'undefined';

export async function resolveToken(): Promise<string | null> {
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