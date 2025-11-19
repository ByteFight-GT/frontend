'use client';

import React from 'react';
import { LeaderboardDTO } from '@/api/model';
import TeamName from '@/components/team-name';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { ScrimmageButton } from '../../team/v2/ScrimmageButton';
import { EloDisplay, GLICKO_UNRATED } from '@/components/elo-display';
import { RankDisplay } from '@/components/rank-display';

type StickyLeaderboardCardProps = {
	isMyTeam: boolean;
	team: LeaderboardDTO;
	columnWidths: number[]; // simulates a table. SCUFFED I KNOW!!!!
};

/**
 * An extremely scuffed replication of a table row from the leaderboard table.
 * sticky scrolling was too hard to do with actual table rows because of weird relative positioning
 * and table restrictions, so im just using a custom div for this. uhh we have to make sure
 * all the paddings on each of these children, as well as the widths of each column, match
 * the table though. works for now............ uh.......
 */
export const StickyLeaderboardCard = ({ team, isMyTeam, columnWidths }: StickyLeaderboardCardProps) => {
	return (
		<div 
		key={team.teamUuid}
		style={{
			gridTemplateColumns: columnWidths.map(width => `${width}px`).join(' '),
		}}
		className='grid items-center text-sm'>

			<div className='p-4 text-xl'>
				<RankDisplay rank={team.glicko === GLICKO_UNRATED? null : team.rank} />
			</div>

			<div className='p-4 w-fit text-xl font-mono'>
				<EloDisplay value={team.glicko} />
			</div>

			<div className='p-4 max-w-lg ellipsis'>
				<h2>
					<TeamName 
					asLink={true}
					showTeamTypeBadge={true} 
					teamType={team.type} 
					teamName={team.teamName} 
					teamUuid={team.teamUuid} />
				</h2>
				{team.members?
					<p className='text-xs text-secondary-foreground'>
						{team.members.join(", ")}
					</p>
					:
					<p className='text-xs italic text-muted-foreground'>
						Members Hidden
					</p>
				}
			</div>

			<div className='p-4 max-w-xl'>
				{team.quote?
					<TooltipProvider>
						<Tooltip>
							<TooltipTrigger className='max-w-full cursor-default'>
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
			</div>

			<div className='p-4'>
				<div className='w-fit ml-auto'>
					<ScrimmageButton variant="secondary" isSelf={isMyTeam} teamUuid={team.teamUuid} />
				</div>
			</div>

		</div>
	);
};
