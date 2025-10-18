'use client';

import React from 'react';
import { formatDateTime, formatPlural } from '../../util/util';
import { TextSkeleton } from '@/components/skeleton';
import { useTeamStore } from '../teamStore';

import './TeamInfoHeader.css';

export const TeamInfoHeaderLeft = () => {
	const teamStore = useTeamStore();
	
	if (teamStore.error) {
		return null;
	}

	return (
		<div className='team-info-subheader'>

			<div className='team-info-subheader'>
				<div className='team-info-subheader-item'>
					<TextSkeleton show={!teamStore.team} width="20em">
						<p>Team Created </p>
						{teamStore.team && <p className='team-info-subheader-value'>{formatDateTime(teamStore.team.creationDateTime)}</p>}
					</TextSkeleton>
				</div>
				<div className='team-info-subheader-item'>
					<TextSkeleton show={!teamStore.team} width="20em">
						<p>Team Code: </p>
						{teamStore.team && <p className='team-info-subheader-value'>{teamStore.team.teamCode}</p>}
					</TextSkeleton>
				</div>
				<div className='team-info-subheader-item'>
					<TextSkeleton show={!teamStore.team} width="20em">
						{teamStore.team && <p className='team-info-subheader-value'>{formatPlural(teamStore.team.numberOfPlayers, 'Member', 'Members')}</p>}
					</TextSkeleton>
				</div>
			</div>

		</div>
	)
};
