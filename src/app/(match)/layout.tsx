import type { Metadata } from "next";
import "../globals.css";
import { fontVariables } from "../fonts";
import { ThemeProvider } from "@/components";
import { Toaster } from "@/components";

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
    <html lang="en" suppressHydrationWarning className={fontVariables}>
      <body className="flex min-h-screen flex-col">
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
