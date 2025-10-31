'use client';

import React from 'react';
import './TeamInfoHeader.css';
import { useTeamStore } from '../teamStore';
import { Session } from '@supabase/supabase-js';
import { EditTeam } from './EditTeam';
import { ScrimmageButton } from '../components';

export const TeamInfoHeaderRight = ({ isMyTeam, teamUuid } : { isMyTeam: boolean, teamUuid: string }) => {
	const teamStore = useTeamStore();

	if (teamStore.error === 'No team') {
		return null;
	}

	return (
		<div>
			<div className='team-info-page-actions'>
				<ScrimmageButton isSelf={isMyTeam} teamUuid={teamUuid} />
				{isMyTeam && <EditTeam />}
			</div>
		</div>
	);
};
