import { readFile } from "node:fs/promises";
import path from "node:path";
import ReactMarkdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import { getCompetitionBySlug } from "@/api/bytefight";

const DEFAULT_COMPETITION_DESCRIPTION =
  "Competition rules are not published yet. Please check back later.";
const FALLBACK_COMPETITION_NAMES: Record<string, string> = {
  bf2026: "ByteFight 2026",
  cs3600_sp2026: "CS 3600 Spring 2026",
};

const PUBLIC_RULES_DIRECTORY = path.join(process.cwd(), "public/compete-rules");
const SOURCE_RULES_DIRECTORY = path.join(
  process.cwd(),
  "src/app/(default-nav)/compete/[competition]/rules_md",
);

function resolveMarkdownImageSrc(src: string | undefined, competition: string) {
  if (!src) {
    return src;
  }

  if (src.startsWith("./images/")) {
    const fileName = src.replace("./images/", "");
    return `/compete/${competition}/images/${fileName}`;
  }

  if (src.startsWith("/overview/images/")) {
    const fileName = src.replace("/overview/images/", "");
    return `/compete/${competition}/images/${fileName}`;
  }

  return src;
}

async function loadRulesMarkdown(competition: string): Promise<string | null> {
  const fileName = `rules_${competition}.md`;
  const rulesPathCandidates = [
    path.join(PUBLIC_RULES_DIRECTORY, fileName),
    path.join(SOURCE_RULES_DIRECTORY, fileName),
  ];

  let sawUnexpectedError = false;

  for (const rulesPath of rulesPathCandidates) {
    try {
      const rulesMarkdown = await readFile(rulesPath, "utf8");

      if (rulesPath !== rulesPathCandidates[0]) {
        console.warn(
          `[compete-overview] loaded rules from source fallback for slug ${competition} at ${rulesPath}`,
        );
      }

      return rulesMarkdown;
    } catch (error) {
      const err = error as NodeJS.ErrnoException;
      if (err.code !== "ENOENT") {
        sawUnexpectedError = true;
        console.error(
          `[compete-overview] unexpected error while loading rules markdown for slug ${competition} at ${rulesPath}`,
          error,
        );
      }
    }
  }

  if (sawUnexpectedError) {
    console.error(
      `[compete-overview] failed to load rules markdown for slug ${competition}. Tried: ${rulesPathCandidates.join(
        ", ",
      )}`,
    );
  }

  return null;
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
  const rulesMarkdown = await loadRulesMarkdown(competition);

  if (rulesMarkdown === null) {
    const competitionSummary = await loadCompetitionSummary(competition);

    return (
      <section className="space-y-3">
        <article className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-muted-foreground prose-li:text-muted-foreground prose-strong:text-foreground prose-strong:font-semibold">
          <ReactMarkdown remarkPlugins={[remarkBreaks]}>
            {competitionSummary.description}
          </ReactMarkdown>
        </article>
      </section>
    );
  }

  return (
    <div>
      <article className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-foreground prose-li:text-foreground prose-strong:text-foreground prose-strong:font-semibold">
        <ReactMarkdown
          components={{
            img: ({ alt, src, ...props }) => {
              // ReactMarkdown sends blob as a possible src type idk why. but its internal??
              const resolvedSrc = resolveMarkdownImageSrc(src as string | undefined, competition);
              if (!resolvedSrc) return null;
              return (
                <img
                  alt={alt ?? ""}
                  src={resolvedSrc}
                  {...props}
                />
              );
            },
          }}
        >
          {rulesMarkdown}
        </ReactMarkdown>
      </article>
    </div>
  );
}
