import { Toaster, Navbar, Footer } from "@/components";
import { type LayoutProps } from "../layout";

export default async function CompeteLayout(props: LayoutProps) {
  return (
    <>
      <main className="flex-1">
        {props.children}
      </main>

      <Toaster richColors />
    </>
  );
}
