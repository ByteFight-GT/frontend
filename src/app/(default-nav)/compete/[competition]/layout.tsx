import { Badge, GenericPage } from "@/components";
import { CompeteWindow } from "./components/CompeteWindow";
import { CompetitionProvider } from "./components/CompetitionProvider";
import { getCompetitionBySlug, getAllCompetitions } from "@/api/bytefight";
import { getSession } from "@/api/get";
import type { CompetitionDto } from "@/api/model";
import { DEFAULT_LEADERBOARD_PAGE_SIZE } from "@/constants";
import { toCompetitionOption } from "../competitionOptions";
import { notFound } from "next/navigation";
import "./layout.css";

const FALLBACK_COMPETITION_NAMES: Record<string, string> = {
  bf2026: "ByteFight 2026",
  cs3600_sp2026: "CS 3600 Spring 2026",
};

function buildFallbackCompetition(slug: string): CompetitionDto | null {
  const fallbackName = FALLBACK_COMPETITION_NAMES[slug];
  if (!fallbackName) {
    return null;
  }

  const now = new Date().toISOString();
  return {
    settings: {},
    slug,
    name: fallbackName,
    description: "Competition info temporarily unavailable.",
    active: true,
    internal: false,
    allowCreateTeam: false,
    allowCreateUserMatch: false,
    allowEditTeamName: false,
    allowJoinTeam: false,
    allowLeaveTeam: false,
    allowNewSubmission: false,
    allowSetSubmission: false,
    leaderboardPageSize: DEFAULT_LEADERBOARD_PAGE_SIZE,
    leaderboardPagination: false,
    whitelisted: false,
    timestamps: {
      createdAt: now,
      updatedAt: now,
    },
  };
}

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
    getAllCompetitions().catch((error) => {
      console.error(
        `[compete-layout] failed to fetch competition list: ${competition}`,
        error,
      );
      return [];
    }),
    getCompetitionBySlug(competition).catch((error) => {
      console.error(
        `[compete-layout] failed to fetch competition by slug: ${competition}`,
        error,
      );
      return null;
    }),
  ]);

  const resolvedCompetitionData =
    competitionBySlug ?? competitions.find((c) => c.slug === competition);
  const fallbackCompetition = buildFallbackCompetition(competition);

  if (!resolvedCompetitionData && !fallbackCompetition) {
    console.error(
      `[compete-layout] no competition data available for slug: ${competition}`,
    );
    notFound();
  }

  if (!resolvedCompetitionData && fallbackCompetition) {
    console.warn(
      `[compete-layout] using fallback competition data for slug: ${competition}`,
    );
  }

  const competitionData = resolvedCompetitionData ?? fallbackCompetition!;

  const competitionOptions = competitions.map(toCompetitionOption);
  if (!competitionOptions.some((o) => o.slug === competitionData.slug)) {
    competitionOptions.push(toCompetitionOption(competitionData));
  }

  return (
    <GenericPage
      variant="wide"
      titleEle={
        competitionData.internal ? (
          <span className="inline-flex flex-wrap items-center gap-3">
            {competitionData.name}
            <Badge variant="secondary">Internal</Badge>
          </span>
        ) : (
          competitionData.name
        )
      }
    >
      <CompetitionProvider competition={competitionData}>
        <CompeteWindow
          competitionOptions={competitionOptions}
          session={session}
        >
          {children}
        </CompeteWindow>
      </CompetitionProvider>
    </GenericPage>
  );
}