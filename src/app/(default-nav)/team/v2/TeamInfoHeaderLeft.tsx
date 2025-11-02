'use client';

import React from 'react';
import { formatDateTime, formatPlural } from '../../util/util';

import './TeamInfoHeader.css';
import { PublicTeamDto, SelfTeamDto } from '@/api/model';

export const TeamInfoHeaderLeft = ({team} : {team: PublicTeamDto | SelfTeamDto}) => {
	return (
		<div className='flex-grow'>
			<div className='team-info-subheader-item'>
					<p>Team Created </p>
					<p className='font-bold'>{formatDateTime(team.creationDateTime)}</p>
			</div>
			<div className='team-info-subheader-item'>
				{("teamCode" in team) && 
					<>
						<p>Team Code: </p>
						<p className='font-bold'>{team.teamCode}</p>
					</>
				}
				
			</div>
			<div className='team-info-subheader-item'>
				<p className='font-bold'>{formatPlural(team.numberOfPlayers, 'Member', 'Members')}</p>
			</div>
		</div>
	)
};
