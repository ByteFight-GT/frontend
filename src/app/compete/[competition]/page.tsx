import { readFile } from "node:fs/promises";

import { getCompetitionBySlug } from "@/api/bytefight";
import { extractMarkdownOutline } from "@/utils/markdownOutline";
import { MarkdownOutline } from "./components/MarkdownOutline";
import { RulesMarkdown } from "./components/RulesMarkdown";

const DEFAULT_COMPETITION_DESCRIPTION =
  "Competition rules are not published yet. Please check back later.";
const FALLBACK_COMPETITION_NAMES: Record<string, string> = {
  bf2026: "ByteFight 2026",
  cs3600_sp2026: "CS 3600 Spring 2026",
};

async function loadRulesMarkdown(compSlug: string): Promise<string | null> {
  try {
    return await readFile(`${process.cwd()}/public/comps/${compSlug}/docs/rules.md`, "utf8");
  } catch (error) {
    const err = error as NodeJS.ErrnoException;
    if (err.code !== "ENOENT") {
      console.error(`Failed to load rules md for ${compSlug}:`, error);
    } else {
      console.warn(`Rules md not found for ${compSlug}!`);
    }
    return null;
  }
}

async function loadCompetitionSummary(competition: string): Promise<{
  name: string;
  description: string;
}> {
  try {
    const competitionData = await getCompetitionBySlug(competition);
    return {
      name: competitionData.name,
      description:
        competitionData.description?.trim() || DEFAULT_COMPETITION_DESCRIPTION,
    };
  } catch (error) {
    console.error(
      `[compete-overview] failed to fetch competition metadata for slug ${competition}`,
      error,
    );

    return {
      name: FALLBACK_COMPETITION_NAMES[competition] ?? competition,
      description: DEFAULT_COMPETITION_DESCRIPTION,
    };
  }
}

type CompeteOverviewProps = {
  params: Promise<{ competition: string }>;
};

export default async function CompeteOverview({ params }: CompeteOverviewProps) {
  const { competition } = await params;

  const rulesMarkdown = await loadRulesMarkdown(competition) 
    ?? (await loadCompetitionSummary(competition)).description;

  const outline = extractMarkdownOutline(rulesMarkdown);

  return (
    <div className="flex gap-10">
      <RulesMarkdown>{rulesMarkdown}</RulesMarkdown>

      {/* note: desktop only for now */}
      <MarkdownOutline headings={outline} className="hidden lg:block" />
    </div>
  );
}
