import { GenericPage } from "@/components/generic-page";
import { SCPWindow } from "./components/SCPWindow";
import { CompetitionProvider } from "./components/CompetitionProvider";
import { getCompetitionBySlug, getAllCompetitions } from "@/api/bytefight";
import { getSession } from "@/api/get";
import "./layout.css";

type SCPLayoutProps = {
  children: React.ReactNode;
  // Params must be a Promise in Next.js 15+
  params: Promise<{ competition: string }>;
};

export default async function SCPLayout({ children, params }: SCPLayoutProps) {
  // 1. Await the params first
  const { competition } = await params;

  // 2. Fetch all data in parallel to avoid a waterfall
  const [session, competitions, competitionData] = await Promise.all([
    getSession(),
    getAllCompetitions(),
    getCompetitionBySlug(competition)
  ]);

  const competitionMap = Object.fromEntries(
    competitions.map((c) => [c.slug, c.name]),
  );

  return (
    <GenericPage
      variant="wide"
      titleEle={competitionData?.name ?? "Competition"}
    >
      <CompetitionProvider competition={competitionData}>
        <SCPWindow competitionMap={competitionMap} session={session}>
          {children}
        </SCPWindow>
      </CompetitionProvider>
    </GenericPage>
  );
}