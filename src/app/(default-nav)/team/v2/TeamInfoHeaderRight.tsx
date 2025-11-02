'use client';

import React from 'react';
import './TeamInfoHeader.css';
import { EditTeam } from './EditTeam';
import { ScrimmageButton } from './ScrimmageButton';
import { SessionInfo } from '@/api/get';
import { SubmissionForm } from '../../competitions/components';
import { PublicTeamDto, SelfTeamDto } from '@/api/model';

export const TeamInfoHeaderRight = (
	{ session, isMyTeam, teamUuid, team } : 
	{ session: SessionInfo, isMyTeam: boolean, teamUuid: string, team: PublicTeamDto | SelfTeamDto | null }
) => {

	return (
		<div>
			<div className='team-info-page-actions'>
				<ScrimmageButton isSelf={isMyTeam} teamUuid={teamUuid} />
				{isMyTeam && <SubmissionForm session={session} competition={""} team={team as SelfTeamDto} />}
				{isMyTeam && <EditTeam />}
			</div>
		</div>
	);
};
