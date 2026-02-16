"use client";

import { LeaderboardDto } from '@/api/model';
import { ScrimmageButton } from '../../../team/v2/ScrimmageButton';
import { EloDisplay, GLICKO_UNRATED } from '@/components/elo-display';
import TeamName from '@/components/team-name';
import { RankDisplay } from '@/components/rank-display';
import { MessageCircleMoreIcon, UsersIcon } from 'lucide-react';
import React from 'react';
import { useCompetition } from '../../../components/CompetitionProvider';


type LeaderboardCardMobileProps = {
	isMyTeam: boolean;
	team: LeaderboardDto;
};



export const LeaderboardCardMobile = React.forwardRef<HTMLTableRowElement, LeaderboardCardMobileProps>(
	
	
	({ team, isMyTeam }, ref) => {
	const competition = useCompetition();
	return (
		<div 
		ref={ref} 
		className={`
			flex flex-col px-2 py-4 border-t border-border 
			${isMyTeam? 'my-lb-card' : ''}
			${team.type == 'ta_bot' ? 'ta-lb-card' : ''}
		`}>
			<div className='flex items-center'>
				<div className='text-2xl'>
					<RankDisplay rank={team.rank} />
				</div>
				&ensp;
				<div className='font-mono text-2xl'>
					<EloDisplay value={team.glicko} />
				</div>
				&ensp;
				<h2 className='ellipsis text-xl'>
					<TeamName 
					competitionSlug={competition.slug}
					asLink={true}
					showTeamTypeBadge={true} 
					teamType={team.type} 
					teamName={team.teamName} 
					teamUuid={team.teamUuid} />
				</h2>
			</div>

			<div className='w-full text-base'>
				{team.teamQuote?
					<p className='text-secondary-foreground'>
						<MessageCircleMoreIcon className='inline align-middle' />&nbsp;
						{team.teamQuote}
					</p>
					:
					<p className='italic text-muted-foreground'>
						<MessageCircleMoreIcon className='inline align-middle' />&nbsp;
						No team quote set
					</p>
				}
			</div>

			<div className='w-full'>
				{team.members?
					<p className='text-sm text-secondary-foreground'>
						<UsersIcon className='inline align-middle' />&nbsp;
						{team.members?.map((member) => member.username).join(", ") ||
                "No members"}
					</p>
					:
					<p className='text-sm italic text-muted-foreground'>
						<UsersIcon className='inline align-middle' />&nbsp;
						Members Hidden
					</p>
				}
			</div>

			<ScrimmageButton variant="secondary" isSelf={isMyTeam} teamUuid={team.teamUuid} className='w-full my-2' />
		</div>
	);
});
LeaderboardCardMobile.displayName = 'LeaderboardCardMobile';
