import { GenericPage } from "@/components";

import { readFile } from "node:fs/promises";
import path from "node:path";
import ReactMarkdown from "react-markdown";

export default async function TermsOfServicePage() {
	const tosMarkdown = await readFile(
		path.join(process.cwd(), "src/app/(landing-nav)/tos/tos.md"),
		"utf8"
	);

	return (
		<GenericPage variant="thin">
			<div className="prose dark:prose-invert max-w-none">
				<ReactMarkdown>
					{tosMarkdown}
				</ReactMarkdown>
			</div>
		</GenericPage>
	);
}
