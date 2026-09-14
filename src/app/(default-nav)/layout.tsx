import { Toaster, Navbar, Footer } from "@/components";
import { type LayoutProps } from "../layout";


export default async function DefaultLayout(props: LayoutProps) {
  return (
    <>
      <Navbar className="pt-[var(--navbar-topMargin)] mb-[var(--navbar-bottomMargin)]" />

      <main className="flex-1">
        {props.children}
      </main>

      <Toaster richColors />

      <Footer />
    </>
  );
}
