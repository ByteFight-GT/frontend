import { GOAUTH_JWT_COOKIE, isGoAuth } from "@/utils/authProvider";

const isBrowser = () =>
  typeof window !== "undefined" && typeof document !== "undefined";

export async function resolveToken(): Promise<string | null> {
  try {
    if (isGoAuth && isBrowser()) {
      const cookieMatch = document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${GOAUTH_JWT_COOKIE}=`));
      return cookieMatch ? (cookieMatch.split("=")[1] ?? null) : null;
    }

    if (isGoAuth) {
      const { cookies } = await import("next/headers");
      const cookieStore = await cookies();
      return cookieStore.get(GOAUTH_JWT_COOKIE)?.value ?? null;
    }

    if (isBrowser()) {
      const { createClient } = await import("@/utils/client");
      const supabase = createClient();
      const { data } = await supabase.auth.getSession();
      return data.session?.access_token ?? null;
    } else {
      const [{ cookies }, { createServerClient }] = await Promise.all([
        import("next/headers"),
        import("@supabase/ssr"),
      ]);

      const cookieStore = await cookies();
      const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
          cookies: {
            getAll: () => cookieStore.getAll(),
            setAll: () => {},
          },
        },
      );

      const { data } = await supabase.auth.getSession();
      return data.session?.access_token ?? null;
    }
  } catch {}
  return null;
}
