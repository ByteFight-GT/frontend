"use client";

import { LeaderboardDTO } from '@/api/model';
import { ScrimmageButton } from '@/app/(default-nav)/team/v2/ScrimmageButton';
import { EloDisplay, GLICKO_UNRATED } from '@/components/elo-display';
import TeamName from '@/components/team-name';
import { RankDisplay } from '@/components/rank-display';
import { MessageCircleMoreIcon, UsersIcon } from 'lucide-react';
import React from 'react';

type LeaderboardCardMobileProps = {
	isMyTeam: boolean;
	team: LeaderboardDTO;
};

export const LeaderboardCardMobile = React.forwardRef<HTMLTableRowElement, LeaderboardCardMobileProps>(
	({ team, isMyTeam }, ref) => {
	return (
		<div 
		ref={ref} 
		className={`
			flex flex-col px-2 py-4 border-t border-border 
			${isMyTeam? 'my-lb-card' : ''}
			${team.type == 'TA_BOT' ? 'ta-lb-card' : ''}
		`}>
			<div className='flex items-center'>
				<div className='text-2xl'>
					<RankDisplay rank={team.glicko === GLICKO_UNRATED? null : team.rank} />
				</div>
				&ensp;
				<div className='font-mono text-2xl'>
					<EloDisplay value={team.glicko} />
				</div>
				&ensp;
				<h2 className='ellipsis text-xl'>
					<TeamName 
					asLink={true}
					showTeamTypeBadge={true} 
					teamType={team.type} 
					teamName={team.teamName} 
					teamUuid={team.teamUuid} />
				</h2>
			</div>

			<div className='w-full text-base'>
				{team.quote?
					<p className='text-secondary-foreground'>
						<MessageCircleMoreIcon className='inline align-middle' />&nbsp;
						{team.quote}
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
						{team.members.join(", ")}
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
