export const AUTH_PROVIDER =
  process.env.NEXT_PUBLIC_AUTH_PROVIDER ?? "supabase";
export const GOAUTH_BASE_URL = process.env.NEXT_PUBLIC_GOAUTH_URL ?? "";
export const GOAUTH_ANON_KEY =
  process.env.NEXT_PUBLIC_GOAUTH_ANON_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "";
export const GOAUTH_JWT_COOKIE = "goauth_jwt";

export const isGoAuth = AUTH_PROVIDER === "goauth";
