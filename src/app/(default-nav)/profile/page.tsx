'use server';

import { redirect } from 'next/navigation';
import { getPlayer, getSession } from '@/api/get';
import { UserInfoCard } from './components/ProfileInfoCard';
import { TeamInfoCard } from './components/TeamInfoCard';
import { BadgesCard } from './components/BadgesCard';
import { UploadResumeButton } from './components/UploadResumeButton';
import { GenericPage } from "@/components";
import Link from 'next/link';
import { SelfPlayerDto } from '@/api/model';


export default async function ProfilePage() {
	const userSession = await getSession();

	if (!userSession.isAuthenticated) {
		return redirect('/login');
	}

	const mePlayer: SelfPlayerDto = await getPlayer();

	return (
		<GenericPage>
			<div className="mb-6 flex items-center justify-between gap-3">
				<h1 className="text-4xl lg:text-5xl font-bold">Profile</h1>
				<UploadResumeButton />
			</div>
			<p className="mb-6 text-sm text-muted-foreground">
				This page is private. View your <Link href={`/profile/${mePlayer.username}`}>public profile here</Link>.
			</p>
			<div className="grid gap-6 md:grid-cols-2">
				<UserInfoCard player={mePlayer} session={userSession} />
				<TeamInfoCard />
				<BadgesCard />
			</div>
		</GenericPage>
	);
}