import { readFile } from "node:fs/promises";
import path from "node:path";
import ReactMarkdown from "react-markdown";
import { useCompetition } from "./components/CompetitionProvider";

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

export default async function CompeteOverview() {
  const competition = useCompetition();
  const rulesPath = path.join(
    process.cwd(),
    `src/app/(default-nav)/compete/[competition]/rules_md/rules_${competition.slug}.md`,
  );
  const rulesMarkdown = await readFile(rulesPath, "utf8");

  return (
    <div>
      <article className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-foreground prose-li:text-foreground prose-strong:text-foreground prose-strong:font-semibold">
        <ReactMarkdown
          components={{
            img: ({ alt, src, ...props }) => (
              <img
                alt={alt ?? ""}
                src={resolveMarkdownImageSrc(src, competition.slug)}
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
