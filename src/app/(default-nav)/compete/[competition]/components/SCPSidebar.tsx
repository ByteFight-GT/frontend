"use client";

import { CalendarIcon, ChartNoAxesCombinedIcon, FileIcon, HomeIcon, TrophyIcon, UploadIcon } from 'lucide-react';
import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import React from 'react';

const SIDEBAR_LINKS = [
	{
		href: '',
		name: 'Overview',
		icon: <HomeIcon />,
	},
	{
		href: 'leaderboard',
		name: 'Leaderboard',
		icon: <ChartNoAxesCombinedIcon />,
	},
	{
		href: 'resources',
		name: 'Resources',
		icon: <FileIcon />,
	},
	{
		href: 'schedule',
		name: 'Schedule',
		icon: <CalendarIcon />,
	},
	{
		href: 'submissions',
		name: 'Submissions',
		icon: <UploadIcon />,
	},
	{
		href: 'results',
		name: 'Results',
		icon: <TrophyIcon />,
	},
];

type CompetePageSidebarProps = {
	competition: string;
};
export const SCPSidebar = (props: CompetePageSidebarProps) => {

	const segment = useSelectedLayoutSegment();

	return (
		<div className='scp-sidebar'>

			<Link href="/compete" className="text-muted-foreground hover:underline text-sm w-fit my-2 mx-2">
				&larr; All Competitions
			</Link>

			{SIDEBAR_LINKS.map(link => (
				<SCPSidebarLink
					key={link.href}
					href={`/compete/${props.competition}/${link.href}`}
					name={link.name}
					icon={link.icon}
					active={(segment ?? '') === link.href}
				/>
			))}

			<hr className='my-2' />

			<h2 className='font-semibold mb-2 mx-2'>Details</h2>
			
		</div>
	);
};

type SCPSidebarLinkProps = {
	href: string;
	name: string;
	icon: React.ReactNode;
	active: boolean;
};
const SCPSidebarLink = (props: SCPSidebarLinkProps) => {
	return (
		<Link className={`scp-sidebar-link ${props.active ? 'active' : ''}`} href={props.href}>
			{props.icon}
			{props.name}
		</Link>
	);
}
