'use server';

import { redirect } from 'next/navigation';
import { getPlayer, getSession } from '@/api/get';
import { UserInfoCard } from './components/ProfileInfoCard';
import { TeamInfoCard } from './components/TeamInfoCard';
import { BadgesCard } from './components/BadgesCard';
import { GenericPage } from '@/components/generic-page';


export default async function ProfilePage() {
	const userSession = await getSession();

	if (!userSession.isAuthenticated) {
		return redirect('/login');
	}

	const mePlayer = await getPlayer();

	return (
		<GenericPage titleEle="Profile">
			<div className="grid gap-6 md:grid-cols-2">
				<UserInfoCard player={mePlayer} session={userSession} />
				<TeamInfoCard />
				<BadgesCard />
			</div>
		</GenericPage>
	);
}