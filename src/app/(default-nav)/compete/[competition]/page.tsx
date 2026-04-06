import { readFile } from "node:fs/promises";
import path from "node:path";
import ReactMarkdown from "react-markdown";
import { notFound } from "next/navigation";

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
        console.error(
          `[compete-overview] unexpected error while loading rules markdown for slug ${competition} at ${rulesPath}`,
          error,
        );
      }
    }
  }

  console.error(
    `[compete-overview] failed to load rules markdown for slug ${competition}. Tried: ${rulesPathCandidates.join(
      ", ",
    )}`,
  );
  return null;
}

type CompeteOverviewProps = {
  params: Promise<{ competition: string }>;
};

export default async function CompeteOverview({ params }: CompeteOverviewProps) {
  const { competition } = await params;
  const rulesMarkdown = await loadRulesMarkdown(competition);

  if (!rulesMarkdown) {
    notFound();
  }

  return (
    <div>
      <article className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-foreground prose-li:text-foreground prose-strong:text-foreground prose-strong:font-semibold">
        <ReactMarkdown
          components={{
            img: ({ alt, src, ...props }) => (
              <img
                alt={alt ?? ""}
                src={resolveMarkdownImageSrc(src, competition)}
                {...props}
              />
            ),
          }}
        >
          {rulesMarkdown}
        </ReactMarkdown>
      </article>
    </div>
  );
}
