'use client';

import React from 'react';
import { formatDateTime, formatPlural } from '../../../util/util';

import './TeamInfoHeader.css';
import { PublicTeamDto, SelfTeamDto } from '@/api/model';

export const TeamInfoHeaderLeft = ({ team }: { team: PublicTeamDto | SelfTeamDto }) => {
	return (
		<div className='flex-grow'>
			{(team.type != 'TA_BOT') && <div className='team-info-subheader-item'>
				<p>Team Created </p>
				<p className='font-bold'>{formatDateTime(team.creationDateTime)}</p>
			</div>}

			{("teamCode" in team) &&
				<div className='team-info-subheader-item'>
					<p>Team Code: </p>
					<p className='font-bold'>{team.teamCode}</p>
				</div>
			}

			{(team.type != 'TA_BOT') && <div className='team-info-subheader-item'>
				<p className='font-bold'>{formatPlural(team.numberOfPlayers, 'Member', 'Members')}</p>
			</div>}

			{(team.type == 'TA_BOT') && <div className='team-info-subheader-item'>
				This is a benchmark agent created by the instructional team.
			</div>}
		</div>
	)
};
