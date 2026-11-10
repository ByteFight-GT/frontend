import { type Metadata } from "next";

import '@fortawesome/fontawesome-svg-core/styles.css';
import "./globals.css";

import { ThemeProvider } from "@/components";
import { TOSPopup } from "@/components/TOSPopup";
import { GlobalStateProvider } from "@/hooks/GlobalState";
import { getAllCompetitions, getCurrentUser } from "@/api/bytefight";
import { CompetitionDto, type SelfAuthUserDto } from "@/api/model";
import { fontVariables } from "./fonts";


export const metadata: Metadata = {
  metadataBase: new URL("https://bytefight.org/"),
  title: "ByteFight",
  description: "Code for Glory",
};

export type LayoutProps = Readonly<{children: React.ReactNode}>;

export default async function RootLayout(props: LayoutProps) {

  const errors: string[] = [];
  let currentUser: SelfAuthUserDto | null;
  try {
    currentUser = await getCurrentUser();
  } catch (error) {
    currentUser = null;
    errors.push(`Failed to fetch authentication: ${error}`);
    console.error(`Failed to fetch authentication: ${error}`);
  }

  let competitions: CompetitionDto[] = [];
  try {
    competitions = await getAllCompetitions();
  } catch (error) {
    errors.push(`Failed to fetch competitions: ${error}`);
    console.error(`Failed to fetch competitions: ${error}`);
  }

  return (
    <html lang="en" suppressHydrationWarning className={fontVariables}>
      <body className="antialiased flex min-h-screen flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark">

          <TOSPopup currentUser={currentUser} />

          <GlobalStateProvider currentUser={currentUser} errors={errors} allCompetitions={competitions}>
            {props.children}
          </GlobalStateProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
