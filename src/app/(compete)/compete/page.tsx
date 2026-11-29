import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAllCompetitions } from "@/api/bytefight";
import type { CompetitionDto } from "@/api/model";
import { toCompetitionOption } from "./competitionOptions";
import { CompeteEmptyState } from "./components/CompeteEmptyState";
import { LAST_COMPETITION_COOKIE } from "./lastCompetition";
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

  // autoredirect to the previous visited comp
  const lastSlug = (await cookies()).get(LAST_COMPETITION_COOKIE)?.value;
  if (lastSlug && competitions.some((c) => c.slug === lastSlug)) {
    redirect(`/compete/${lastSlug}`);
  }

  const mostRecentActive = findMostRecentActive(competitions);

  if (mostRecentActive) {
    redirect(`/compete/${mostRecentActive.slug}`);
  }

  return (
    <CompeteEmptyState
      competitionOptions={competitions.map(toCompetitionOption)}
    />
  );
}
