'use client';

import React from 'react';
import '../leaderboard.css';
import { LeaderboardDTO } from '@/api/model';
import { TableCell, TableRow } from '@/components/ui/table';
import TeamName from '@/components/team-name';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { ScrimmageButton } from '../../team/v2/ScrimmageButton';
import { EloDisplay, GLICKO_UNRATED } from '@/components/elo-display';
import { RankDisplay } from '@/components/rank-display';
import { useTeamStore } from '../../team/teamStore';
import { Button } from '@/components/ui/button';

type LeaderboardCardProps = {
	isMyTeam: boolean;
	team: LeaderboardDTO;
};

export const LeaderboardCard = React.forwardRef<HTMLTableRowElement, LeaderboardCardProps>(
	({ team, isMyTeam }, ref) => {

		const teamStore = useTeamStore();

		return (
			<TableRow 
			ref={ref} 
			key={team.teamUuid} 
			className={
				(isMyTeam ? 'my-lb-card' : '') + 
				" " + 
				(team.type == 'TA_BOT' ? 'ta-lb-card' : '')}>

				<TableCell className='text-xl'>
					<RankDisplay rank={team.glicko === GLICKO_UNRATED? null : team.rank} />
				</TableCell>

				<TableCell className='text-xl font-mono'>
					<EloDisplay value={team.glicko} />
				</TableCell>

				<TableCell className='max-w-lg ellipsis'>
					<h2>
						<TeamName 
						asLink={true}
						showTeamTypeBadge={true} 
						teamType={team.type} 
						teamName={team.teamName} 
						teamUuid={team.teamUuid} />
					</h2>
					{team.type != 'TA_BOT' && (team.members ?
						<p className='text-xs text-secondary-foreground'>
							{team.members.join(", ")}
						</p>
						:
						<p className='text-xs italic text-muted-foreground'>
							Members Hidden
						</p>)
					}
				</TableCell>

				<TableCell>
					{team.quote?
						<TooltipProvider>
							<Tooltip>
								<TooltipTrigger className='max-w-full'>
									<p className='text-left ellipsis text-secondary-foreground'>{team.quote}</p>
								</TooltipTrigger>
								<TooltipContent>
									<p className='max-w-xl'>{team.quote}</p>
								</TooltipContent>
							</Tooltip>
						</TooltipProvider>
					:
						<p className='text-left italic text-muted-foreground'>No team quote set</p>
					}
				</TableCell>

				{teamStore.team && !teamStore.error && <TableCell className='flex justify-end'>
					<ScrimmageButton variant="secondary" isSelf={isMyTeam} teamUuid={team.teamUuid} />
				</TableCell>}

			</TableRow>
		);
	}
);
LeaderboardCard.displayName = 'LeaderboardCard';
