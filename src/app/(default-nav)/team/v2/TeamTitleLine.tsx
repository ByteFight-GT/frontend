'use client';

import React from 'react';
import { TextSkeleton } from '@/components/skeleton';
import { useTeamStore } from '../teamStore';
import './TeamInfoHeader.css';
import { MessageCircleMoreIcon } from 'lucide-react';
import { PublicTeamDto } from '@/api/model';

export const TeamTitleLine = ({ team } : {team: PublicTeamDto}) => {
	return (
		<div className='mb-4'>
			<div className='team-title-line'>
				<h1 className='team-info-team-name'>
					<TextSkeleton show={!team} width="8em">
						{team.name}
					</TextSkeleton>
				</h1>
				<h2 className='team-info-elo'>
					<TextSkeleton show={!team} width="4em">
						[{team.glicko?.toFixed(0)}]
					</TextSkeleton>
				</h2>
				{/* TODO - get actual placement on leaderboard */}
				<h2 className='team-info-rank'>
					#35 
				</h2>
			</div>

			<div className='team-info-subheader-item'>
				<MessageCircleMoreIcon />
				<TextSkeleton show={!team} width="20em">
					{team && <p className="team-info-quote">&quot;{team.quote}&quot;</p>}
				</TextSkeleton>
			</div>
		</div>
	)
};
