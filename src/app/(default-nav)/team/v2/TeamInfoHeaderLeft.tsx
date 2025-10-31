'use client';

import React from 'react';
import { formatDateTime, formatPlural } from '../../util/util';
import { TextSkeleton } from '@/components/skeleton';
import { useTeamStore } from '../teamStore';

import './TeamInfoHeader.css';
import { PublicTeamDto, SelfTeamDto } from '@/api/model';

export const TeamInfoHeaderLeft = ({team} : {team: PublicTeamDto | SelfTeamDto}) => {
	return (
		<div className='team-info-subheader'>

			<div className='team-info-subheader'>
				<div className='team-info-subheader-item'>
					<TextSkeleton show={!team} width="20em">
						<p>Team Created </p>
						{team && <p className='team-info-subheader-value'>{formatDateTime(team.creationDateTime)}</p>}
					</TextSkeleton>
				</div>
				<div className='team-info-subheader-item'>
					{("teamCode" in team) && <TextSkeleton show={!team} width="20em">
						<p>Team Code: </p>
						{team && <p className='team-info-subheader-value'>{team.teamCode}</p>}
					</TextSkeleton>}
					
				</div>
				<div className='team-info-subheader-item'>
					<TextSkeleton show={!team} width="20em">
						{team && <p className='team-info-subheader-value'>{formatPlural(team.numberOfPlayers, 'Member', 'Members')}</p>}
					</TextSkeleton>
				</div>
			</div>

		</div>
	)
};
