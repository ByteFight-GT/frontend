import { redirect } from "next/navigation";
import { GenericPage } from "@/components";
import { getAllCompetitions } from "@/api/bytefight";
import type { CompetitionDto } from "@/api/model";
import { CompeteEmptyState } from "./components/CompeteEmptyState";
import "./[competition]/layout.css";

// The redirect target depends on live competition data, so never prerender this.
export const dynamic = "force-dynamic";

function toTimestamp(value: string | undefined): number {
  if (!value) return 0;
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

/**
 * Most recently created competition that is still active. `active` is optional
 * on the DTO, so only an explicit `false` disqualifies a competition.
 */
function findMostRecentActive(
  competitions: CompetitionDto[],
): CompetitionDto | undefined {
  return competitions
    .filter((competition) => competition.active !== false)
    .sort(
      (a, b) =>
        toTimestamp(b.timestamps?.createdAt) -
          toTimestamp(a.timestamps?.createdAt) ||
        toTimestamp(b.timestamps?.updatedAt) -
          toTimestamp(a.timestamps?.updatedAt),
    )[0];
}

export default async function CompeteIndex() {
  const competitions = await getAllCompetitions().catch((error) => {
    console.error("[compete-index] failed to fetch competition list", error);
    return [] as CompetitionDto[];
  });

  const mostRecentActive = findMostRecentActive(competitions);

  if (mostRecentActive) {
    redirect(`/compete/${mostRecentActive.slug}`);
  }

  const competitionMap = Object.fromEntries(
    competitions.map((competition) => [competition.slug, competition.name]),
  );

  return (
    <GenericPage variant="wide" titleEle="Compete">
      <CompeteEmptyState competitionMap={competitionMap} />
    </GenericPage>
  );
}
