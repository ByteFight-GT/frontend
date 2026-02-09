import { redirect } from "next/navigation";
import { cookies } from "next/headers";

import { createClient } from "@/utils/client";
import { GOAUTH_JWT_COOKIE, isGoAuth } from "@/utils/authProvider";

export default async function PrivatePage() {
  if (isGoAuth) {
    const cookieStore = await cookies();
    const token = cookieStore.get(GOAUTH_JWT_COOKIE)?.value;
    if (!token) {
      redirect("/login");
    }
    return <p>Hello</p>;
  }

  const supabase = await createClient();

  const { data, error } = await supabase.auth.getUser();
  if (error || !data?.user) {
    redirect("/login");
  }

  return <p>Hello {data.user.email}</p>;
}
