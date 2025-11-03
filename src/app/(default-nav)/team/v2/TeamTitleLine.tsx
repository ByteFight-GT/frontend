'use client';

import React from 'react';
import './TeamInfoHeader.css';
import { MessageCircleMoreIcon } from 'lucide-react';
import { PublicTeamDto } from '@/api/model';

export const TeamTitleLine = ({ team } : {team: PublicTeamDto}) => {
	return (
		<div className='lg:mb-4 mb-2'>
			<div className='flex lg:flex-row flex-col lg:items-center items-start'>
				<h1 className='lg:text-5xl text-4xl font-extrabold'>
					{team.name}
					&nbsp;
				</h1>

				<div>
					<h2 className='inline-block lg:text-5xl text-2xl text-primary font-extrabold'>
						[{team.glicko.toFixed(0)}]&nbsp;
					</h2>
					{/* TODO - get actual placement on leaderboard */}
					<h2 className='inline-block lg:text-5xl text-2xl text-muted-foreground font-extrabold'>
						#{team.rank}
					</h2>
				</div>

			</div>

			<div className='team-info-subheader-item'>
				<p className="lg:text-2xl text-md my-2 italic">
					<MessageCircleMoreIcon className='inline' />
					&nbsp;
					<span>&quot;{team.quote}&quot;</span>
				</p>
			</div>
		</div>
	)
};
