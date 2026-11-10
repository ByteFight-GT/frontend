'use server';

import { redirect } from 'next/navigation';
import { getPlayer, getSession } from '@/api/get';
import { UserInfoCard } from './components/ProfileInfoCard';
import { BadgesCard } from './components/BadgesCard';
import { ResumeCard } from './components/ResumeCard';
import { GenericPage } from "@/components";
import Link from 'next/link';
import { SelfPlayerDto } from '@/api/model';
import { getProfileCompetitions } from '@/api/bytefight';
import { CompetitionHistoryCard } from './[username]/components/CompetitionHistoryCard';


export default async function ProfilePage() {
	const userSession = await getSession();
	if (!userSession.isAuthenticated) {
		return redirect('/login');
	}

	const mePlayer: SelfPlayerDto = await getPlayer();
	const competitions = await getProfileCompetitions(mePlayer.uuid).catch((error) => {
		console.error(`Failed to fetch competition history: ${error}`);
		return null;
	});

	return (
		<GenericPage>
			<div className="mb-6 flex items-center justify-between gap-3">
				<h1 className="text-4xl lg:text-5xl font-bold">Profile</h1>
			</div>
			<p className="mb-6 text-sm text-muted-foreground">
				This page is private. View your{" "}
				<Link href={`/profile/${mePlayer.username}`} className="underline">
					public profile here
				</Link>.
			</p>
			<div className="grid gap-6 md:grid-cols-2">
				<UserInfoCard player={mePlayer} session={userSession} />
				<CompetitionHistoryCard player={mePlayer} competitions={competitions} />
				<ResumeCard />
				<BadgesCard />
			</div>
		</GenericPage>
	);
}