import './landing.css';

import { Toaster, Navbar, Footer } from "@/components";
import { type LayoutProps } from "../layout";


export default async function RootLayout(props: LayoutProps) {
  return (
    <>
      <div className="sticky top-0 left-0 w-full z-50">
        <Navbar className="pt-[var(--navbar-topMargin)] mb-[var(--navbar-bottomMargin)]" />
      </div>
      <main className="landing-page-main">
        {props.children}
        <Footer />
      </main>
      <Toaster />
    </>
  );
}
