import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { GOAUTH_JWT_COOKIE, isGoAuth } from "@/utils/authProvider";
import { DEFAULT_COMPETE_PATH } from "@/utils/competition";

// Protected sub-pages under /compete/[competition]/ that require authentication.
const PROTECTED_COMPETE_SUB_PATHS = ["/submissions", "/join-team", "/queue"];

// Top-level routes that require authentication.
const PROTECTED_ROUTE_PREFIXES = ["/profile", "/settings", "/private", "/queue", "/admin", "/notifications"];

function isAuthRequired(pathname: string): boolean {
  // The compete landing page (/compete/[comp]) is public,
  // but sub-pages like /submissions, /join-team, /team require auth.
  const competeSubPageMatch = pathname.match(/^\/compete\/[^/]+(\/.*)/);
  if (competeSubPageMatch) {
    const subPath = competeSubPageMatch[1];
    // /team/{uuid} is public (viewing another team), but /team alone is protected
    if (subPath.startsWith("/team")) {
      return subPath === "/team" || subPath === "/team/";
    }
    return PROTECTED_COMPETE_SUB_PATHS.some(p => subPath.startsWith(p));
  }

  // /profile/{username} is a public profile (viewing another player),
  // but /profile alone is the signed-in user's own profile.
  if (pathname === "/profile" || pathname.startsWith("/profile/")) {
    return pathname === "/profile" || pathname === "/profile/";
  }

  // Non-compete protected routes
  return PROTECTED_ROUTE_PREFIXES.some(prefix => pathname.startsWith(prefix));
}

export async function updateSession(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (isGoAuth) {
    const token = request.cookies.get(GOAUTH_JWT_COOKIE)?.value;

    // Redirect authenticated users from / to the default competition page.
    if (token && pathname === "/") {
      const url = request.nextUrl.clone();
      url.pathname = DEFAULT_COMPETE_PATH;
      return NextResponse.redirect(url);
    }

    // Redirect unauthenticated users to /login only for protected routes
    if (!token && isAuthRequired(pathname)) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }

    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Do not run code between createServerClient and
  // supabase.auth.getUser(). A simple mistake could make it very hard to debug
  // issues with users being randomly logged out.

  // IMPORTANT: DO NOT REMOVE auth.getUser()

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (
    !user &&
    isAuthRequired(request.nextUrl.pathname)
  ) {
    // no user on a protected route, redirect to login
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (user && request.nextUrl.pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = DEFAULT_COMPETE_PATH;
    return NextResponse.redirect(url);
  }

  // IMPORTANT: You *must* return the supabaseResponse object as it is.
  // If you're creating a new response object with NextResponse.next() make sure to:
  // 1. Pass the request in it, like so:
  //    const myNewResponse = NextResponse.next({ request })
  // 2. Copy over the cookies, like so:
  //    myNewResponse.cookies.setAll(supabaseResponse.cookies.getAll())
  // 3. Change the myNewResponse object to fit your needs, but avoid changing
  //    the cookies!
  // 4. Finally:
  //    return myNewResponse
  // If this is not done, you may be causing the browser and server to go out
  // of sync and terminate the user's session prematurely!

  return supabaseResponse;
}
