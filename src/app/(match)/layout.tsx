import type { Metadata } from "next";
import "../globals.css";
import "./layout.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  metadataBase: new URL("https://bytefight.org/"),
  title: "ByteFight",
  description: "Code for Glory",
};

export default async function MatchLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="match-page-bg flex min-h-screen flex-col">
        <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem
        disableTransitionOnChange>

          <main className="relative flex-1 flex items-center justify-center">
            {children}
          </main>

          <Toaster richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
