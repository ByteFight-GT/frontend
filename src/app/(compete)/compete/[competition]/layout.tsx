import { CompetitionProvider } from "./components/CompetitionProvider";
import { LastCompetitionTracker } from "./components/LastCompetitionTracker";
import { getCompetitionBySlug, getAllCompetitions, getMyCompetitionTeam, getTeamStatsByTeamUuidAndLadder, getUrgentNotifications, getPublicUrgentNotifications, getNotificationFeed } from "@/api/bytefight";
import { getSession } from "@/api/get";
import { NotificationDtoPriority, type CompetitionDto, type NotificationDto, type SelfTeamDto, type TeamStatsDto } from "@/api/model";
import { toCompetitionOption } from "../competitionOptions";
import { notFound } from "next/navigation";
import "./layout.css";
import { CompeteNavbarWrapper } from "./components/navbar/CompeteNavbarWrapper";
import { CompeteSidebar } from "./components/sidebar/CompeteSidebar";
import { SidebarStateProvider } from "./components/sidebar/SidebarState";
import { DEFAULT_LADDER_SLUG } from "@/utils/competition";
import { CompeteMainWrapper } from "./components/CompeteMainWrapper";
import hardcodedNotifications from "@/content/notifications.json";
import { ApiError } from "@/app/types/api-error";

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

  // Notifications scoped to this competition (site-wide ones have no slug and are shown by the navbar).
  // Urgent ones are available to visitors too; non-urgent ones only come from the signed-in feed.
  const [urgentNotifications, feedNotifications] = await Promise.all([
    (session?.isAuthenticated ? getUrgentNotifications() : getPublicUrgentNotifications()).catch((error) => {
      console.error(`[compete-layout] failed to fetch urgent notifications`, error);
      return [] as NotificationDto[];
    }),
    session?.isAuthenticated
      ? getNotificationFeed({ size: 50 })
          .then((feed) => feed.content ?? [])
          .catch((error) => {
            console.error(`[compete-layout] failed to fetch notification feed`, error);
            return [] as NotificationDto[];
          })
      : Promise.resolve([] as NotificationDto[]),
  ]);
  // Hardcoded in src/content/notifications.json. Ids must be negative so they never collide with backend ids.
  const frontendNotifications: NotificationDto[] = (hardcodedNotifications as Omit<NotificationDto, "unread">[]).map(
    (n) => ({ ...n, unread: false }),
  );
  const now = Date.now();
  const competitionNotifications = [
    ...new Map([...feedNotifications, ...urgentNotifications, ...frontendNotifications].map((n) => [n.id, n])).values(),
  ]
    .filter(
      (n) =>
        n.competitionSlug === competitionData.slug &&
        (!n.expireAt || new Date(n.expireAt).getTime() > now),
    )
    // urgent first, then newest first
    .sort(
      (a, b) =>
        Number(b.priority === NotificationDtoPriority.URGENT) -
          Number(a.priority === NotificationDtoPriority.URGENT) ||
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  const competitionOptions = competitions.map(toCompetitionOption);
  if (!competitionOptions.some((o) => o.slug === competitionData.slug)) {
    competitionOptions.push(toCompetitionOption(competitionData));
  }


  let myTeam: SelfTeamDto | null = null;
  let myTeamStats: TeamStatsDto | null = null;
  let teamFetchError: boolean = false;
  if (session?.isAuthenticated) {
    try {
      myTeam = await getMyCompetitionTeam(competitionData.slug);
      if (myTeam) {
        myTeamStats = await getTeamStatsByTeamUuidAndLadder(myTeam.uuid, DEFAULT_LADDER_SLUG);
      }
    } catch (error) {
      if (error instanceof ApiError && error.problem?.status === 404) {
        // normal, prob they just dont have a team
      } else {
        console.error(
          `[compete-layout] failed to fetch team data/stats for ${competitionData.slug}`,
          error,
        );
        teamFetchError = true;
      }
    }
  }


  return (
    <SidebarStateProvider>
      <CompetitionProvider competition={competitionData} myTeam={myTeam}>
        <LastCompetitionTracker slug={competitionData.slug} />
        <div className="compete-page">
          <CompeteNavbarWrapper competition={competitionData} competitionOptions={competitionOptions} />

          <div className="compete-body">
            <CompeteSidebar session={session} myTeam={myTeam} myTeamStats={myTeamStats} />

            <CompeteMainWrapper notifications={competitionNotifications}>
              {children}
            </CompeteMainWrapper>
          </div>
        </div>
      </CompetitionProvider>
    </SidebarStateProvider>
  );
}