"use client";

import React from "react";
import Link from "next/link";
import { DownloadIcon, ExternalLink } from "lucide-react";

import { Button, ButtonGroup } from "@/components";
import { CompetePageCard } from "../../components/CompetePageCard";

/** Maps platform display name -> download URL. */
export type AppDownloads = Record<string, string>;

type AppDownloadCardProps = {
	downloads: AppDownloads;
};

export default function AppDownloadCard({ downloads }: AppDownloadCardProps) {
	const platforms = Object.keys(downloads);
	const [selected, setSelected] = React.useState(platforms[0]);

	if (platforms.length === 0) return null;

	return (
		<CompetePageCard header="ByteFight App">
			<p className="text-muted-foreground text-sm mb-4">
				Download the desktop app for your platform.
			</p>
			<ButtonGroup className="mb-4 flex-wrap">
				{platforms.map((platform) => (
					<Button
						key={platform}
						type="button"
						variant={platform === selected ? "default" : "outline"}
						aria-pressed={platform === selected}
						onClick={() => setSelected(platform)}
					>
						{platform}
					</Button>
				))}
			</ButtonGroup>
			<Button asChild variant="link" className="w-fit p-0 text-primary">
				<Link href={downloads[selected]} target="_blank" rel="noopener noreferrer">
					Download App
					<ExternalLink />
				</Link>
			</Button>
		</CompetePageCard>
	);
}
