import { readFile } from "node:fs/promises";
import path from "node:path";
import ReactMarkdown from "react-markdown";

export default async function CompeteOverview() {
  const rulesPath = path.join(
    process.cwd(),
    "src/app/(default-nav)/compete/[competition]/rules.md",
  );
  const rulesMarkdown = await readFile(rulesPath, "utf8");

  return (
    <div>
      <article
        className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-foreground prose-li:text-foreground prose-strong:text-foreground prose-strong:font-semibold"
      >
        <ReactMarkdown>{rulesMarkdown}</ReactMarkdown>
      </article>
    </div>
  );
}
