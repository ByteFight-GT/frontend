'use server';

import { redirect } from 'next/navigation';
import { JoinTeamCard, CreateTeamCard } from './components';
import { getSession } from '@/api/get';
import { GenericPage } from '@/components/generic-page';

export default async function TeamManagementPage() {
	const userSession = await getSession();

	if (!userSession.isAuthenticated) {
		return redirect('/login');
	}
		
	return (
		<GenericPage titleEle="Team Management">
			<div className="grid gap-6 md:grid-cols-2">
				<CreateTeamCard />
				<JoinTeamCard />
			</div>
		</GenericPage>
	);
}