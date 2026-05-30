import "../globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/footer/footer";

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
      <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange>
        <body className="antialiased flex min-h-screen overflow-x-hidden overflow-y-auto flex-col">
        
          <div className="sticky top-0 left-0 z-50">
            <Navbar className="pt-[var(--navbar-topMargin)] mb-[var(--navbar-bottomMargin)]" />
          </div>
          <main className="landing-page-main">
            {children}
            <Footer />
          </main>
          <Toaster />
        </body>
      </ThemeProvider>
    </html>
  );
}
