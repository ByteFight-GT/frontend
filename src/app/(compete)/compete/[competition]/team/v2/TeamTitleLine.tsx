'use client';

import './TeamInfoHeader.css';
import { InfoIcon } from 'lucide-react';
import { PublicTeamDto } from '@/api/model';
import { Alert, AlertDescription, AlertTitle, EloDisplay, GLICKO_UNRATED, RankDisplay, TeamName } from '@/components';
import { getGetLadderLeaderboardByCompetitionUrl, getLadderLeaderboardByCompetition } from '@/api/bytefight';
import useSWR from 'swr';
import { DEFAULT_LADDER_SLUG } from '@/utils/competition';
import { ClassScoreAlert } from './ClassScoreAlert';


export const TeamTitleLine = ({ team, isMyTeam }: { team: PublicTeamDto, isMyTeam: boolean }) => {

	const {data: lbData, isLoading: lbLoading, error: lbError} = useSWR(
		getGetLadderLeaderboardByCompetitionUrl(team.competition.slug, DEFAULT_LADDER_SLUG),
		() => getLadderLeaderboardByCompetition(team.competition.slug, DEFAULT_LADDER_SLUG));
	const thisTeamLbData = lbData?.find(t => t.teamUuid === team.uuid);


	return (
		<div className='lg:mb-4 mb-2'>

			{lbError && <Alert variant="destructive">
				<AlertTitle>Leaderboard Error</AlertTitle>
				<AlertDescription>
					An error occured while fetching leaderboard data, so elo and rank cannot be shown:
					<pre className='text-sm mt-2'>{lbError.message}</pre>
				</AlertDescription>
			</Alert>}
			{!lbLoading &&  !lbError && !thisTeamLbData && <Alert variant="destructive">
				<AlertTitle>Leaderboard Data Not Found</AlertTitle>
				<AlertDescription>
					The team was not found on the ranked leaderboard, so elo and rank cannot be shown.
				</AlertDescription>
			</Alert>}


			<div className='flex lg:flex-row flex-col lg:items-center items-start max-w-full'>
				<h1 className='text-3xl lg:text-4xl xl:text-5xl lg:mr-4 text-wrap break-words font-bold'>
					<TeamName competitionSlug={team.competition.slug} showTeamTypeBadge={true} teamName={team.name} teamType={team.type} />
				</h1>

				{thisTeamLbData && <div className='flex-shrink-0'>
					<h2 className='inline-block align-middle text-3xl lg:text-4xl xl:text-5xl mr-4'>
						<EloDisplay value={thisTeamLbData?.glicko} />
					</h2>
					<h2 className='inline-block align-middle text-3xl lg:text-4xl xl:text-5xl'>
						<RankDisplay rank={((!thisTeamLbData?.rank) || thisTeamLbData?.glicko === GLICKO_UNRATED)? null : thisTeamLbData?.rank} />
					</h2>
				</div>}
			</div>

			{!team.deletionDto.deleted && <div className='team-info-subheader-item'>
				<p className="lg:text-xl mt-2 italic">
					&quot;{team.quote}&quot;
				</p>
			</div>}

			<ClassScoreAlert
				competitionSlug={team.competition.slug}
				teamUuid={team.uuid}
				isMyTeam={isMyTeam}
				leaderboard={lbData}
			/>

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
