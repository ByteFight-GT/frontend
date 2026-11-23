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
			<h1 className="text-4xl lg:text-5xl mb-4 font-bold">Your Profile</h1>

			<p className="mb-8 text-muted-foreground">
				This page is private. View your{" "}
				<Link href={`/profile/${mePlayer.username}`} className="underline">
					public profile here
				</Link>.
			</p>

			<div className="columns-1 gap-6 md:columns-2">
				<div className="mb-6 break-inside-avoid">
					<UserInfoCard player={mePlayer} session={userSession} />
				</div>
				<div className="mb-6 break-inside-avoid">
					<ResumeCard />
				</div>

				<div className="mb-6 break-inside-avoid">
					<CompetitionHistoryCard player={mePlayer} competitions={competitions} />
				</div>
				<div className="mb-6 break-inside-avoid">
					<BadgesCard />
				</div>
			</div>
		</GenericPage>
	);
}