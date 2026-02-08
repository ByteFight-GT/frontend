'use server';

import { redirect } from 'next/navigation';
import { JoinTeamCard, CreateTeamCard } from './components';
import { getSession } from '@/api/get';
import { GenericPage } from '@/components/generic-page';

export default async function TeamManagementPage({
  params,
}: {
  params: { competition: string };
}) {
	const { competition } = params;
		
	return (
		<div className="grid gap-6 md:grid-cols-2">
			<CreateTeamCard competitionSlug={competition} />
			<JoinTeamCard competitionSlug={competition} />
		</div>
	);
}