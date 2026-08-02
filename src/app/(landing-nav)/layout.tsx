import "../globals.css";
import type { Metadata } from "next";
import { fontVariables } from "../fonts";
import { Toaster, Navbar, Footer, ThemeProvider } from "@/components";

import './landing.css';

export const metadata: Metadata = {
  metadataBase: new URL("https://bytefight.org/"),
  title: "ByteFight",
  description: "Code for Glory",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={fontVariables}>
      <body className="antialiased flex min-h-screen overflow-x-hidden overflow-y-auto flex-col landing-background">
        <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem
        disableTransitionOnChange>
          <div className="sticky top-0 left-0 w-full z-50">
            <Navbar className="pt-[var(--navbar-topMargin)] mb-[var(--navbar-bottomMargin)]" />
          </div>
          <main className="landing-page-main">
            {children}
            <Footer />
          </main>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
