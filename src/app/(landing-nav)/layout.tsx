import type { Metadata } from "next";
import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import '@fortawesome/fontawesome-svg-core/styles.css';
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/footer";
import RickrollLinkRoulette from "@/components/rickroll-link-roulette";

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
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased flex min-h-screen overflow-x-hidden overflow-y-auto flex-col">
        <RickrollLinkRoulette />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="sticky top-0 left-0 z-50">
            <Navbar className="pt-[var(--navbar-topMargin)] mb-[var(--navbar-bottomMargin)]" />
          </div>
          <main className="relative">
            {children}
          </main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
