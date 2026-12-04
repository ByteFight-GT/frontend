"use server";

import { Button, GenericPage } from "@/components";
import ReactMarkdown from "react-markdown";

import remarkBreaks from "remark-breaks";
import remarkGfm from 'remark-gfm';

import { readFile } from "fs/promises";
import Link from "next/link";

export default async function AboutPage() {

	const aboutMarkdown = await readFile(`${process.cwd()}/public/about_text.md`, "utf8");

	return (
		<GenericPage
		variant="thin"
		titleEle="About ByteFight"
		subtitleEle="Get to know all about how ByteFight works!">

			<div className="flex max-lg:flex-col lg:flex-row gap-x-4 gap-y-2">
				<Button asChild className="flex-1">
					<Link href="/faq" className="w-full">FAQ</Link>
				</Button>

				<Button asChild className="flex-1">
					<Link href="/devs" className="w-full">Developers</Link>
				</Button>

				<Button asChild variant="secondary" className="flex-1">
					<Link href="/tos" className="w-full">Terms of Service</Link>
				</Button>

				<Button asChild variant="secondary" className="flex-1">
					<Link href="/privacy" className="w-full">Privacy Policy</Link>
				</Button>
			</div>

			<hr className="my-4" />

			<article className="font-family-normal prose max-lg:prose-sm dark:prose-invert max-w-none">
				<ReactMarkdown remarkPlugins={[remarkBreaks, remarkGfm]}>
					{aboutMarkdown}
				</ReactMarkdown>
			</article>

		</GenericPage>
	);
}
