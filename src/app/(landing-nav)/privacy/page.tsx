import { GenericPage } from "@/components/generic-page";

import { readFile } from "node:fs/promises";
import path from "node:path";
import ReactMarkdown from "react-markdown";

export default async function PrivacyPolicyPage() {
  const privacyMarkdown = await readFile(
    path.join(process.cwd(), "src", "app", "(landing-nav)", "privacy", "privacy.md"),
    "utf8"
  );

  return (
    <GenericPage variant="thin">
      <div className="prose dark:prose-invert max-w-none">
        <ReactMarkdown>
          {privacyMarkdown}
        </ReactMarkdown>
      </div>
    </GenericPage>
  );
}
