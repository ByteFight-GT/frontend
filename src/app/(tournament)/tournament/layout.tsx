import './page.css';

import { Navbar } from "@/components";
import { Toaster } from "@/components";
import { type LayoutProps } from "@/app/layout";


export default async function RootLayout(props: LayoutProps) {
  return (
    <>
      <div className="tournament-navbar-container">
        <Navbar className="pt-[var(--navbar-topMargin)]" hideUrgentBanner />
      </div>
      <main className="font-mono">
        {props.children}
      </main>
      <Toaster richColors />
    </>
  );
}
