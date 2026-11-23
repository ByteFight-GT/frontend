"use server";

import React from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { Button, Card, CardContent } from "@/components";
import { CompetePageCard } from "../../components/CompetePageCard";


export type ResourceCardProps = {
	icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
	iconColor?: string;
	title: string;
	description: string;
	linkText: string;
	href: string;
};

export default async function ResourceCard(props: ResourceCardProps) {
	return (
		<CompetePageCard header={props.title}>
			<p className="text-muted-foreground text-sm mb-6 flex-grow">
				{props.description}
			</p>
			<Button asChild variant="link" className="w-fit p-0 text-primary">
				<Link href={props.href} target="_blank" rel="noopener noreferrer">
					{props.linkText} 
					<ExternalLink />
				</Link>
			</Button>
		</CompetePageCard>
	);
}
