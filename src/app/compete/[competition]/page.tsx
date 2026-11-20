import { readFile } from "node:fs/promises";

import ReactMarkdown from "react-markdown";

import { getCompetitionBySlug } from "@/api/bytefight";
import {
  extractMarkdownOutline,
  outlineRehypePlugins,
  outlineRemarkPlugins,
} from "@/utils/markdownOutline";
import { MarkdownOutline } from "./components/MarkdownOutline";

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
      <article className="font-family-normal prose prose-sm dark:prose-invert max-w-none min-w-0 flex-1 [&_:is(h1,h2,h3,h4,h5,h6)]:scroll-mt-6 prose-code:before:content-none prose-code:after:content-none prose-code:text-[1em] prose-code:text-[hsl(var(--gold-light))]">
        <ReactMarkdown
          remarkPlugins={outlineRemarkPlugins}
          rehypePlugins={outlineRehypePlugins}
          components={{
            // optional max width via url hash, e.g. ![alt](/img.png#w=128)
            img: ({ node: _node, src, alt, ...props }) => {
              const str = typeof src === "string" ? src : "";
              const match = str.match(/#w=(\d+)$/);
              const maxWidth = match ? Number(match[1]) : undefined;
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  {...props}
                  src={match ? str.slice(0, match.index) : str}
                  alt={alt ?? ""}
                  style={maxWidth ? { maxWidth: `${maxWidth}px` } : undefined}
                />
              );
            },
          }}
        >
          {rulesMarkdown}
        </ReactMarkdown>
      </article>

      {/* desktop only for now */}
      <MarkdownOutline headings={outline} className="hidden lg:block" />
    </div>
  );
}
