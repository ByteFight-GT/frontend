import { createClient } from "@/utils/server";
import { redirect } from "next/navigation";
import LoginFrame from "./components";

export default async function LoginPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    return redirect("/");
  }

  return (
    <LoginFrame/>
  );
}