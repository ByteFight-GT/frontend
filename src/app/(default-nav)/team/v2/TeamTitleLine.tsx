'use client';

import React from 'react';
import { TextSkeleton } from '@/components/skeleton';
import { useTeamStore } from '../teamStore';
import './TeamInfoHeader.css';
import { MessageCircleMoreIcon } from 'lucide-react';

export const TeamTitleLine = () => {

	const teamStore = useTeamStore();

	// TODO - use skeletons/display errors n stuff
	if (teamStore.error) {
		return null;
	}

	return (
		<div className='mb-4'>
			<div className='team-title-line'>
				<h1 className='team-info-team-name'>
					<TextSkeleton show={!teamStore.team} width="8em">
						{teamStore.team?.name}
					</TextSkeleton>
				</h1>
				<h2 className='team-info-elo'>
					<TextSkeleton show={!teamStore.team?.glicko} width="4em">
						[{teamStore.team?.glicko?.toFixed(0)}]
					</TextSkeleton>
				</h2>
				{/* TODO - get actual placement on leaderboard */}
				<h2 className='team-info-rank'>
					#35 
				</h2>
			</div>

			<div className='team-info-subheader-item'>
				<MessageCircleMoreIcon />
				<TextSkeleton show={!teamStore.team} width="20em">
					{teamStore.team && <p className="team-info-quote">&quot;{teamStore.team.quote}&quot;</p>}
				</TextSkeleton>
			</div>
		</div>
	)
};
