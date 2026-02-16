'use client';

import React from 'react';
import './TeamInfoHeader.css';
import { InfoIcon, MessageCircleMoreIcon } from 'lucide-react';
import { PublicTeamDto } from '@/api/model';
import { EloDisplay, GLICKO_UNRATED } from '@/components/elo-display';
import { RankDisplay } from '@/components/rank-display';
import TeamName from '@/components/team-name';

export const TeamTitleLine = ({ team }: { team: PublicTeamDto }) => {
	return (
		<div className='lg:mb-4 mb-2'>
			<div className='flex lg:flex-row flex-col lg:items-center items-start'>
				<h1 className='lg:text-5xl lg:mr-4 text-[2.5rem] font-bold'>
					<TeamName competitionSlug={team.competition.slug} showTeamTypeBadge={true} teamName={team.name} teamType={team.type} />
				</h1>

				{/* <div>
					<h2 className='inline-block align-middle lg:text-5xl text-3xl mr-4'>
						<EloDisplay value={team.glicko} />
					</h2>
					<h2 className='inline-block align-middle lg:text-5xl text-3xl'>
						<RankDisplay rank={((!team.rank) || team.glicko === GLICKO_UNRATED)? null : team.rank} />
					</h2>
				</div> */}
			</div>

			{!team.deletionDto.deleted && <div className='team-info-subheader-item'>
				<p className="lg:text-2xl text-lg mt-2 italic">
					<MessageCircleMoreIcon className='inline' />
					&nbsp;
					<span>&quot;{team.quote}&quot;</span>
				</p>
			</div>}

			{(team.type == 'ta_bot') && 
				<div className='info-banner tTA flex gap-2 items-center mt-4'>
					<div className='flex-shrink-0'>
						<InfoIcon className='text-foreground' />
					</div>
					<p className='text-foreground flex-grow'>	
						This is an official benchmark agent created by the instructional team.
					</p>
				</div>
			}
		</div>
	)
};
