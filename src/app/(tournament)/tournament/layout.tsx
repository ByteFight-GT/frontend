import type { Metadata } from "next";
import "../../globals.css";
import { fontVariables } from "../../fonts";
import './page.css';
import { ThemeProvider, Navbar } from "@/components";
import '@fortawesome/fontawesome-svg-core/styles.css';
import { Toaster } from "@/components";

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
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="tournament-navbar-container">
            <Navbar className="pt-[var(--navbar-topMargin)]" />
          </div>
          <main className="font-mono">
            {children}
          </main>
          <Toaster richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
