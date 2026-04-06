import { readFile } from "node:fs/promises";
import path from "node:path";
import ReactMarkdown from "react-markdown";
import { notFound } from "next/navigation";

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

type CompeteOverviewProps = {
  params: Promise<{ competition: string }>;
};

export default async function CompeteOverview({ params }: CompeteOverviewProps) {
  const { competition } = await params;
  const rulesPath = path.join(
    process.cwd(),
    `src/app/(default-nav)/compete/[competition]/rules_md/rules_${competition}.md`,
  );
  let rulesMarkdown: string;
  try {
    rulesMarkdown = await readFile(rulesPath, "utf8");
  } catch (error) {
    console.error(
      `[compete-overview] failed to load rules markdown for slug ${competition} at ${rulesPath}`,
      error,
    );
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
