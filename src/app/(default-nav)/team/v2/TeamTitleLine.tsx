'use client';

import React from 'react';
import './TeamInfoHeader.css';
import { MessageCircleMoreIcon, Trash2Icon } from 'lucide-react';
import { PublicTeamDto } from '@/api/model';
import { EloDisplay } from '@/components/elo-display';
import { RankDisplay } from '@/components/rank-display';
import TeamName from '@/components/team-name';
import { TeamTypeBadge } from '@/components/team-type-badge';

export const TeamTitleLine = ({ team }: { team: PublicTeamDto }) => {
	return (
		<div className='lg:mb-4 mb-2'>
			<div className='flex lg:flex-row flex-col lg:items-center items-start'>
				<h1 className='lg:text-5xl text-4xl font-bold'>
					<TeamName showTeamTypeBadge={team.type == 'TA_BOT'} teamName={team.name} teamType={team.type} />
					&nbsp;
				</h1>

				<div>
					<h2 className='inline-block lg:text-5xl text-3xl mr-4'>
						<EloDisplay value={team.glicko} />
					</h2>
					{team.rank &&
						<h2 className='inline-block lg:text-5xl text-3xl'>
							<RankDisplay rank={team.rank} />
						</h2>}
				</div>
			</div>

			{!team.isDeleted && <div className='team-info-subheader-item'>
				<p className="lg:text-2xl text-md my-2 italic">
					<MessageCircleMoreIcon className='inline' />
					&nbsp;
					<span>&quot;{team.quote}&quot;</span>
				</p>
			</div>}
		</div>
	)
};
