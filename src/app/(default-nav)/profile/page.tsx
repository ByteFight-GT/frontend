'use server';

import { redirect } from 'next/navigation';
import { getPlayer, getSession } from '@/api/get';
import { UserInfoCard } from './components/ProfileInfoCard';
import { TeamInfoCard } from './components/TeamInfoCard';
import { BadgesCard } from './components/BadgesCard';
import { UploadResumeButton } from './components/UploadResumeButton';
import { GenericPage } from '@/components/generic-page';


export default async function ProfilePage() {
	const userSession = await getSession();

	if (!userSession.isAuthenticated) {
		return redirect('/login');
	}

	const mePlayer = await getPlayer();

	return (
		<GenericPage>
			<div className="mb-6 flex items-center justify-between gap-3">
				<h1 className="text-4xl lg:text-5xl font-bold">Profile</h1>
				<UploadResumeButton />
			</div>
			<div className="grid gap-6 md:grid-cols-2">
				<UserInfoCard player={mePlayer} session={userSession} />
				<TeamInfoCard />
				<BadgesCard />
			</div>
		</GenericPage>
	);
}