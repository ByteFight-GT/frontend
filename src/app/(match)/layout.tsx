import type { Metadata } from "next";
import "../globals.css";
import "./layout.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { SideNav } from "./SideNav";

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
      <body className="match-page-bg flex flex-col lg:h-screen lg:overflow-hidden">
        <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem
        disableTransitionOnChange>

          <main className="flex-grow min-h-0 flex flex-col lg:flex-row lg:gap-2 lg:overflow-hidden">
            
            <div className="hidden lg:block">
              <SideNav />
            </div>
            
            <div className="flex min-w-0 flex-1">
              {children}
            </div>
          </main>

          <Toaster richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
