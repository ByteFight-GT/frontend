import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { DesktopNavigation, Logo, MobileMenu } from "@/components/navbar-components";
import ProfileDropdown from "@/components/profile-dropdown";
import '@fortawesome/fontawesome-svg-core/styles.css';
import { createClient } from '@/utils/server';
import { Toaster } from "@/components/ui/sonner";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDiscord } from '@fortawesome/free-brands-svg-icons';
import { SocialIcon } from 'react-social-icons';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ByteFight",
  description: "Code for Glory",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();

  const {
    data: { session },
  } = await supabase.auth.getSession();

  return (
    /*
    * (Revlord:)
    * root of the app, add stuff here you want consistant across the entire app.
    * please remember write quality comments since this is a collaborative codebase so issues can be resolved swiftly! Happy Coding
    * ---x---x---x---
    * -> ThemeProvider has already been added as you can see below
    * -> added suppressHydrationWarning to the HTML and got the font variables here from body tag to avoid the theming issues
    *   -> If you find a better solution to this, make a PR, ill review it.
    * -> if Redux is required, it will be added here
    */
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body
        className="antialiased"
      >
        <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem
        disableTransitionOnChange
        >
        <div className="relative flex min-h-screen flex-col">
        <nav className="sticky top-0 z-50 border-b bg-background" role="navigation">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex items-center justify-between h-16">
                      <Logo/>
                      <DesktopNavigation/>
                      <div className="flex items-center space-x-4 md:pl-14">
                        {/* <RightSideButtons/> */}
                        <ProfileDropdown session={session}/>               
                        <div className="flex items-center space-x-2">
                          <SocialIcon url="https://discord.gg/uakrHEcAaN" style={{ height: 30, width: 30 }}/>
                          <SocialIcon url="https://www.instagram.com/bytefightgt?igsh=aDJiYnl2YWU1YTU1&utm_source=qr" style={{ height: 30, width: 30 }}/>
                        </div>
                        <MobileMenu/>
                      </div>
                  </div>
              </div>
          </nav>
          <main className="flex-1 pt-8">
            {children}
          </main>
          <Toaster />
        </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
