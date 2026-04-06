import { GenericPage } from "@/components/generic-page";
import { CompeteWindow } from "./components/CompeteWindow";
import { CompetitionProvider } from "./components/CompetitionProvider";
import { getCompetitionBySlug, getAllCompetitions } from "@/api/bytefight";
import { getSession } from "@/api/get";
import { notFound } from "next/navigation";
import "./layout.css";

type CompeteLayoutProps = {
  children: React.ReactNode;
  // Params must be a Promise in Next.js 15+
  params: Promise<{ competition: string }>;
};

export default async function CompeteLayout({ children, params }: CompeteLayoutProps) {
  // 1. Await the params first
  const { competition } = await params;

  // 2. Fetch all data in parallel and gracefully handle backend fetch failures.
  const [session, competitions, competitionBySlug] = await Promise.all([
    getSession(),
    getAllCompetitions().catch(() => []),
    getCompetitionBySlug(competition).catch(() => null),
  ]);

  const competitionData =
    competitionBySlug ?? competitions.find((c) => c.slug === competition);

  if (!competitionData) {
    notFound();
  }

  const competitionMap = Object.fromEntries(
    competitions.map((c) => [c.slug, c.name]),
  );
  competitionMap[competitionData.slug] ??= competitionData.name;

  return (
    <GenericPage
      variant="wide"
      titleEle={competitionData.name}
    >
      <CompetitionProvider competition={competitionData}>
        <CompeteWindow competitionMap={competitionMap} session={session}>
          {children}
        </CompeteWindow>
      </CompetitionProvider>
    </GenericPage>
  );
}