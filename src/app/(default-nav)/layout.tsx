import type { Metadata } from "next";
import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import '@fortawesome/fontawesome-svg-core/styles.css';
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
      <body className="antialiased flex min-h-screen flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar className="pt-[var(--navbar-topMargin)] mb-[var(--navbar-bottomMargin)]" />
          <main className="flex-1">
            {children}
          </main>
          <Toaster richColors />

          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
