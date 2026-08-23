"use server";

import React from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { Button, Card, CardContent } from "@/components";


type ResourceCardProps = {
	icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
	iconColor?: string;
	title: string;
	description: string;
	linkText: string;
	href: string;
};

export default async function ResourceCard(props: ResourceCardProps) {
	return (
		<Card className="bg-card border-border flex flex-col">
			<CardContent className="p-6 flex flex-col h-full">
				<div className="flex items-center gap-3 mb-4">
					<props.icon className="text-muted-foreground" />
					<h3 className="text-lg font-bold">{props.title}</h3>
				</div>
				<p className="text-muted-foreground text-sm mb-6 flex-grow">
					{props.description}
				</p>
				<Button asChild variant="link" className="w-fit p-0 text-primary">
					<Link href={props.href} target="_blank" rel="noopener noreferrer">
						{props.linkText} 
						<ExternalLink />
					</Link>
				</Button>
			</CardContent>
		</Card>
	);
}
