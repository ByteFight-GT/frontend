"use client";

import { LeaderboardDto } from '@/api/model';
import { ScrimmageButton } from '../../../team/v2/ScrimmageButton';
import { EloDisplay, GLICKO_UNRATED, RankDisplay, TeamName } from '@/components';
import { MessageCircleMoreIcon, UsersIcon } from 'lucide-react';
import React from 'react';
import { useCompetition } from '../../../components/CompetitionProvider';
import { UserName } from "@/components/UserName/UserName";


type LeaderboardCardMobileProps = {
	isMyTeam: boolean;
	team: LeaderboardDto;
};



export const LeaderboardCardMobile = React.forwardRef<HTMLTableRowElement, LeaderboardCardMobileProps>(
	
	
	({ team, isMyTeam }, ref) => {
	const { competition, myTeam } = useCompetition();
	return (
		<div 
		ref={ref} 
		className={`
			flex flex-col px-2 py-4 border-t border-border 
			${isMyTeam? 'my-lb-card' : ''}
			${team.type == 'ta_bot' ? 'ta-lb-card' : ''}
		`}>
			<div className='flex items-center'>
				<div className='text-xl'>
					<RankDisplay rank={team.rank} />
				</div>
				&ensp;
				<div className='font-mono text-xl'>
					<EloDisplay value={team.glicko} />
				</div>
				&ensp;
				<TeamName 
				className='text-xl truncate'
				competitionSlug={competition.slug}
				asLink={true}
				showTeamTypeBadge={true} 
				teamType={team.type} 
				teamName={team.teamName} 
				teamUuid={team.teamUuid} />
			</div>

			<div className='w-full text-base'>
				{team.teamQuote?
					<p className='text-muted-foreground'>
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
						{team.members.length > 0
							? team.members.map((member, idx) => (
								<span key={member.username}>
									{idx > 0 && <>,&nbsp;</>}
									<UserName username={member.username || ""} isDev={member.dev} className="inline" />
								</span>
							))
							: "No members"}
					</p>
					:
					<p className='text-sm italic text-muted-foreground'>
						<UsersIcon className='inline align-middle' />&nbsp;
						Members Hidden
					</p>
				}
			</div>

			<ScrimmageButton variant="secondary" myTeam={myTeam} team={{ uuid: team.teamUuid, competition }} className='w-full my-2' />
		</div>
	);
});
LeaderboardCardMobile.displayName = 'LeaderboardCardMobile';
