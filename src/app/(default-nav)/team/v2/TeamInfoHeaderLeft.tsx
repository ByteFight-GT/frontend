'use client';

import React from 'react';
import { formatDateTime, formatPlural } from '../../../util/util';

import './TeamInfoHeader.css';
import { PublicTeamDto, SelfTeamDto } from '@/api/model';
import { Trash2Icon } from 'lucide-react';

export const TeamInfoHeaderLeft = ({ team }: { team: PublicTeamDto | SelfTeamDto }) => {
	if (team.isDeleted) {
		return (
			<div className="mt-2 inline-flex items-center gap-2 px-2 py-1 rounded-md bg-gray-600 text-white text-md font-normal tracking-wide">
				<Trash2Icon size={14} className="inline-block" />
				<span>Team Deleted</span>
			</div>
		)
	}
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
